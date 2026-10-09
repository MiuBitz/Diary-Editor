#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use base64::{engine::general_purpose::STANDARD, Engine};
use serde::{Deserialize, Serialize};
use std::{
    fs::{self, OpenOptions},
    io::Write,
    path::{Path, PathBuf},
    sync::Mutex,
};
use tauri::Manager;

struct Storage {
    data: PathBuf,
    gate: Mutex<()>,
}
#[derive(Serialize, Deserialize, Clone)]
struct Entry {
    path: String,
    date: String,
    tags: Vec<String>,
    notes: String,
    links: Vec<String>,
}
#[derive(Serialize, Deserialize)]
struct Config {
    diary: PathBuf,
}
fn default_diary() -> PathBuf {
    PathBuf::from(r"F:\Other projects\Diary\Miu Diary")
}
fn config(storage: &Storage) -> Result<Config, String> {
    let file = storage.data.join("config.json");
    if file.exists() {
        serde_json::from_slice(&fs::read(file).map_err(err)?).map_err(err)
    } else {
        Ok(Config {
            diary: default_diary(),
        })
    }
}
fn err(e: impl std::fmt::Display) -> String {
    e.to_string()
}
fn atomic_write(path: &Path, bytes: &[u8]) -> Result<(), String> {
    let temp = path.with_extension(format!("tmp-{}", std::process::id()));
    let result = (|| {
        let mut file = OpenOptions::new()
            .write(true)
            .create_new(true)
            .open(&temp)
            .map_err(err)?;
        file.write_all(bytes).map_err(err)?;
        file.sync_all().map_err(err)?;
        drop(file);
        fs::rename(&temp, path).map_err(err)
    })();
    if result.is_err() {
        let _ = fs::remove_file(temp);
    }
    result
}
fn entry_start(source: &str) -> Result<usize, String> {
    let re = regex::Regex::new(r"\bconst\s+entries\s*=\s*\[").unwrap();
    re.find(source).map(|m| m.end()).ok_or_else(|| {
        "Cannot find const entries = [ in entries.js. The diary was not modified.".into()
    })
}
fn insert(source: &str, entry: &Entry) -> Result<String, String> {
    let position = entry_start(source)?;
    let string = |value: &str| serde_json::to_string(value).map_err(err);
    let list = |values: &[String]| -> Result<String, String> {
        Ok(format!(
            "[{}]",
            values
                .iter()
                .map(|value| string(value))
                .collect::<Result<Vec<_>, _>>()?
                .join(", ")
        ))
    };
    let json = format!("    {{\n        path: {},\n        date: {},\n        tags: {},\n        notes: {},\n        links: {}\n    }}", string(&entry.path)?, string(&entry.date)?, list(&entry.tags)?, string(&entry.notes)?, list(&entry.links)?);
    Ok(format!(
        "{}\n{},{}",
        &source[..position],
        json,
        &source[position..]
    ))
}
fn verify_diary(path: &Path) -> Result<String, String> {
    if !path.join("index.html").is_file() {
        return Err(
            "The configured folder does not contain the diary index.html. Use Change folder."
                .into(),
        );
    }
    let source = fs::read_to_string(path.join("entries.js")).map_err(err)?;
    entry_start(&source)?;
    Ok(source)
}
#[tauri::command]
fn get_diary_source(storage: tauri::State<Storage>) -> Result<String, String> {
    let _guard = storage.gate.lock().map_err(err)?;
    verify_diary(&config(&storage)?.diary)
}
#[tauri::command]
fn get_state(storage: tauri::State<Storage>) -> Result<serde_json::Value, String> {
    let _guard = storage.gate.lock().map_err(err)?;
    let cfg = config(&storage)?;
    let mut tags = std::collections::BTreeSet::new();
    let mut warning = String::new();
    match verify_diary(&cfg.diary) {
        Ok(source) => {
            let re = regex::Regex::new(r#""?tags"?\s*:\s*(\[[^\]]*\])"#).unwrap();
            for cap in re.captures_iter(&source) {
                if let Ok(values) = serde_json::from_str::<Vec<String>>(&cap[1]) {
                    tags.extend(values);
                }
            }
        }
        Err(error) => warning = error,
    }
    let draft = storage.data.join("draft.json");
    let draft = if draft.exists() {
        serde_json::from_slice::<serde_json::Value>(&fs::read(draft).map_err(err)?).map_err(err)?
    } else {
        serde_json::Value::Null
    };
    Ok(
        serde_json::json!({"folder":cfg.diary,"tags":tags,"draft":draft,"warning":warning,"dataFolder":storage.data}),
    )
}
#[tauri::command]
fn save_draft(storage: tauri::State<Storage>, draft: serde_json::Value) -> Result<(), String> {
    let _guard = storage.gate.lock().map_err(err)?;
    let bytes = serde_json::to_vec(&draft).map_err(err)?;
    if bytes.len() > 40_000_000 {
        return Err("Draft is too large to save.".into());
    }
    atomic_write(&storage.data.join("draft.json"), &bytes)
}
#[tauri::command]
fn change_folder(storage: tauri::State<Storage>) -> Result<Option<String>, String> {
    let picked = rfd::FileDialog::new()
        .set_title("Choose diary folder (only needed when moving the project)")
        .pick_folder();
    if let Some(path) = picked {
        verify_diary(&path)?;
        let _guard = storage.gate.lock().map_err(err)?;
        atomic_write(
            &storage.data.join("config.json"),
            &serde_json::to_vec(&Config {
                diary: path.clone(),
            })
            .map_err(err)?,
        )?;
        return Ok(Some(path.to_string_lossy().into_owned()));
    }
    Ok(None)
}
#[tauri::command]
fn show_diary(storage: tauri::State<Storage>) -> Result<(), String> {
    let diary = {
        let _guard = storage.gate.lock().map_err(err)?;
        config(&storage)?.diary
    };
    verify_diary(&diary)?;
    let html = fs::canonicalize(diary.join("index.html")).map_err(err)?;
    #[cfg(windows)]
    {
        use std::os::windows::ffi::OsStrExt;
        #[link(name = "shell32")]
        extern "system" {
            fn ShellExecuteW(
                window: *mut std::ffi::c_void,
                operation: *const u16,
                file: *const u16,
                parameters: *const u16,
                directory: *const u16,
                show: i32,
            ) -> isize;
        }
        // Pass the file directly to Windows; no shell command or quoting is involved.
        let path_text = html.to_string_lossy();
        let html = if let Some(network_path) = path_text.strip_prefix(r"\\?\UNC\") {
            format!(r"\\{}", network_path)
        } else {
            path_text
                .strip_prefix(r"\\?\")
                .unwrap_or(&path_text)
                .to_owned()
        };
        let file: Vec<u16> = std::ffi::OsStr::new(&html)
            .encode_wide()
            .chain(Some(0))
            .collect();
        let operation: Vec<u16> = "open".encode_utf16().chain(Some(0)).collect();
        let result = unsafe {
            ShellExecuteW(
                std::ptr::null_mut(),
                operation.as_ptr(),
                file.as_ptr(),
                std::ptr::null(),
                std::ptr::null(),
                1,
            )
        };
        if result <= 32 {
            return Err(format!(
                "Could not open the diary in your default browser (Windows error {result})."
            ));
        }
        Ok(())
    }
    #[cfg(not(windows))]
    {
        let _ = html;
        Err("Opening the diary is currently supported on Windows.".into())
    }
}
#[tauri::command]
fn open_diary_in_vscode(storage: tauri::State<Storage>) -> Result<(), String> {
    let diary = {
        let _guard = storage.gate.lock().map_err(err)?;
        config(&storage)?.diary
    };
    verify_diary(&diary)?;
    let mut candidates = Vec::new();
    for (variable, relative) in [
        ("LOCALAPPDATA", "Programs/Microsoft VS Code/Code.exe"),
        ("ProgramFiles", "Microsoft VS Code/Code.exe"),
        ("ProgramFiles(x86)", "Microsoft VS Code/Code.exe"),
    ] {
        if let Some(base) = std::env::var_os(variable) {
            candidates.push(PathBuf::from(base).join(relative));
        }
    }
    if let Some(paths) = std::env::var_os("PATH") {
        for directory in std::env::split_paths(&paths) {
            candidates.push(directory.join("Code.exe"));
            if directory.join("code.cmd").is_file() {
                if let Some(parent) = directory.parent() {
                    candidates.push(parent.join("Code.exe"));
                }
            }
        }
    }
    let executable = candidates
        .into_iter()
        .find(|path| path.is_file())
        .ok_or("VS Code was not found. Install VS Code and try again.")?;
    let mut command = std::process::Command::new(executable);
    command.arg("--reuse-window").arg(diary);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        command.creation_flags(0x08000000);
    }
    command.spawn().map_err(err)?;
    Ok(())
}
struct FileLock(PathBuf);
impl Drop for FileLock {
    fn drop(&mut self) {
        let _ = fs::remove_file(&self.0);
    }
}
fn save_to_diary(
    diary: &Path,
    mut entry: Entry,
    image: &str,
    formatting: Option<(&str, &str)>,
) -> Result<String, String> {
    if chrono::NaiveDate::parse_from_str(&entry.date, "%Y-%m-%d")
        .map_err(err)?
        .format("%Y-%m-%d")
        .to_string()
        != entry.date
    {
        return Err("Invalid date.".into());
    }
    if image.len() > 40_000_000 {
        return Err("Image is too large.".into());
    }
    let bytes = STANDARD
        .decode(
            image
                .strip_prefix("data:image/webp;base64,")
                .ok_or("Expected a WebP image.")?,
        )
        .map_err(err)?;
    if bytes.len() < 12 || &bytes[..4] != b"RIFF" || &bytes[8..12] != b"WEBP" {
        return Err("Invalid WebP image.".into());
    }
    let lock_path = diary.join(".journal-save.lock");
    let lock=OpenOptions::new().write(true).create_new(true).open(&lock_path).map_err(|_|"Another save is active. If the app previously crashed, remove .journal-save.lock from the diary folder.".to_string())?;
    let _file_lock = FileLock(lock_path);
    drop(lock);
    let original = verify_diary(diary)?;
    let formatted = if let Some((expected, formatted)) = formatting {
        if original != expected {
            return Err("entries.js changed during formatting. Please retry.".into());
        }
        formatted
    } else {
        &original
    };
    let month = diary
        .join("img")
        .join(&entry.date[..4])
        .join(&entry.date[5..7]);
    fs::create_dir_all(&month).map_err(err)?;
    let base = entry.date.replace('-', "_");
    let mut number = 1;
    let name = loop {
        let name = format!("{base}_{number}.webp");
        let prefix = format!(
            "img/{}/{}/{base}_{number}.",
            &entry.date[..4],
            &entry.date[5..7]
        );
        if !month.join(&name).exists()
            && !month.join(format!("{base}_{number}.png")).exists()
            && !original.contains(&prefix)
        {
            break name;
        }
        number += 1;
    };
    entry.path = format!("img/{}/{}/{name}", &entry.date[..4], &entry.date[5..7]);
    let updated = insert(formatted, &entry)?;
    let image_path = month.join(name);
    let mut file = OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&image_path)
        .map_err(err)?;
    let result = (|| {
        file.write_all(&bytes).map_err(err)?;
        file.sync_all().map_err(err)?;
        drop(file);
        if fs::read_to_string(diary.join("entries.js")).map_err(err)? != original {
            return Err("entries.js changed during saving. Please retry.".into());
        }
        atomic_write(&diary.join("entries.js"), updated.as_bytes())
    })();
    if let Err(error) = result {
        let _ = fs::remove_file(image_path);
        return Err(error);
    }
    Ok(entry.path)
}
#[tauri::command]
fn save_entry(
    storage: tauri::State<Storage>,
    entry: Entry,
    image: String,
    source: String,
    formatted_source: String,
) -> Result<String, String> {
    let _guard = storage.gate.lock().map_err(err)?;
    save_to_diary(
        &config(&storage)?.diary,
        entry,
        &image,
        Some((&source, &formatted_source)),
    )
}
#[tauri::command]
fn export_drawing(image: String, date: String) -> Result<Option<String>, String> {
    if image.len() > 40_000_000 {
        return Err("Drawing is too large.".into());
    }
    let bytes = STANDARD
        .decode(
            image
                .strip_prefix("data:image/png;base64,")
                .ok_or("Expected PNG image.")?,
        )
        .map_err(err)?;
    if !bytes.starts_with(b"\x89PNG\r\n\x1a\n") {
        return Err("Invalid PNG image.".into());
    }
    let name = if chrono::NaiveDate::parse_from_str(&date, "%Y-%m-%d").is_ok() {
        format!("{date}-draft.png")
    } else {
        "journal-draft.png".into()
    };
    if let Some(path) = rfd::FileDialog::new()
        .add_filter("PNG drawing", &["png"])
        .set_file_name(&name)
        .save_file()
    {
        fs::write(&path, bytes).map_err(err)?;
        return Ok(Some(path.to_string_lossy().into_owned()));
    }
    Ok(None)
}
fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let data = match std::env::var_os("MIU_DIARY_EDITOR_DATA_DIR") {
                Some(path) => PathBuf::from(path),
                None => app.path().app_data_dir()?,
            };
            fs::create_dir_all(&data)?;
            app.manage(Storage {
                data,
                gate: Mutex::new(()),
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_state,
            get_diary_source,
            save_draft,
            change_folder,
            open_diary_in_vscode,
            show_diary,
            save_entry,
            export_drawing
        ])
        .run(tauri::generate_context!())
        .expect("Unable to start Journal Editor");
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn preserves_source_and_escaped_notes() {
        let source = "const tagGroups = {};\nconst entries = [\n{path: 'old.png'},\n];";
        let entry = Entry {
            path: "new.webp".into(),
            date: "2026-10-06".into(),
            tags: vec!["Journal".into()],
            notes: "සිංහල\n\"quote\" \\".into(),
            links: vec![],
        };
        let updated = insert(source, &entry).unwrap();
        assert!(updated.starts_with("const tagGroups = {};\nconst entries = ["));
        assert!(updated.ends_with("\n{path: 'old.png'},\n];"));
        let start = entry_start(source).unwrap();
        let addition = updated[start..].trim_start();
        let end = addition.find("},").unwrap() + 1;
        assert!(addition[..end].contains(&format!(
            "notes: {}",
            serde_json::to_string(&entry.notes).unwrap()
        )));
        assert!(addition.contains("tags: [\"Journal\"]"));
        assert!(!addition.contains("\"path\":"));
        assert!(entry_start("let other = [];").is_err());
    }
}

#[cfg(test)]
mod file_tests {
    use super::*;
    #[test]
    fn saves_images_and_entries_without_backups_or_touching_real_diary() {
        let fixture = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("target")
            .join(format!(
                "save-test-{}-{}",
                std::process::id(),
                chrono::Local::now().timestamp_nanos_opt().unwrap()
            ));
        fs::create_dir_all(&fixture).unwrap();
        let real = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .parent()
            .unwrap()
            .join("Miu Diary");
        let original = fs::read_to_string(real.join("entries.js")).unwrap();
        fs::write(fixture.join("entries.js"), &original).unwrap();
        fs::write(fixture.join("index.html"), "fixture").unwrap();
        // Exercise file transactions with a RIFF/WebP header; image encoding happens in the UI.
        let image = format!(
            "data:image/webp;base64,{}",
            STANDARD.encode(b"RIFF\x04\x00\x00\x00WEBP")
        );
        let entry = Entry {
            path: String::new(),
            date: "2099-12-31".into(),
            tags: vec!["Journal".into()],
            notes: "සිංහල\n\"quote\" \\".into(),
            links: vec!["https://example.com".into()],
        };
        let first = save_to_diary(&fixture, entry.clone(), &image, None).unwrap();
        assert_eq!(first, "img/2099/12/2099_12_31_1.webp");
        let second = save_to_diary(&fixture, entry.clone(), &image, None).unwrap();
        assert_eq!(second, "img/2099/12/2099_12_31_2.webp");
        let updated = fs::read_to_string(fixture.join("entries.js")).unwrap();
        assert!(updated.contains(&first) && updated.contains(&second));
        assert!(updated.ends_with(&original[entry_start(&original).unwrap()..]));
        assert_eq!(
            fs::read(fixture.join(first)).unwrap(),
            b"RIFF\x04\x00\x00\x00WEBP"
        );
        assert!(!fixture.join(".journal-backups").exists());
        assert!(!fixture.join(".journal-save.lock").exists());
        let before = fs::read(fixture.join("entries.js")).unwrap();
        let mut invalid = entry;
        invalid.date = "2099-02-30".into();
        assert!(save_to_diary(&fixture, invalid, &image, None).is_err());
        assert_eq!(fs::read(fixture.join("entries.js")).unwrap(), before);
        fs::write(fixture.join(".journal-save.lock"), "").unwrap();
        let locked = Entry {
            path: String::new(),
            date: "2099-12-31".into(),
            tags: vec![],
            notes: String::new(),
            links: vec![],
        };
        assert!(save_to_diary(&fixture, locked, &image, None).is_err());
        assert_eq!(fs::read(fixture.join("entries.js")).unwrap(), before);
        assert_eq!(
            fs::read_to_string(real.join("entries.js")).unwrap(),
            original
        );
        fs::remove_dir_all(fixture).unwrap();
    }
    #[test]
    fn atomic_replace_existing_file() {
        let file = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("target")
            .join(format!("atomic-test-{}.json", std::process::id()));
        fs::write(&file, "old").unwrap();
        atomic_write(&file, b"new").unwrap();
        assert_eq!(fs::read_to_string(&file).unwrap(), "new");
        fs::remove_file(file).unwrap();
    }
}
