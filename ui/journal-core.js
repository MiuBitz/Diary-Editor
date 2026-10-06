/* Shared, pure helpers. Existing diary content is preserved byte for byte. */
(function(root){
function insertionPoint(source){
 const match=/\bconst\s+entries\s*=\s*\[/.exec(source);
 if(!match)throw new Error('Could not find const entries = [ in entries.js. No files were changed.');
 return match.index+match[0].length;
}
function insertEntry(source,entry){const point=insertionPoint(source);return source.slice(0,point)+'\n    '+JSON.stringify(entry,null,4).replace(/\n/g,'\n    ')+','+source.slice(point);}
function validDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===value;}
const api={insertionPoint,insertEntry,validDate};
if(typeof module!=='undefined')module.exports=api;else root.JournalCore=api;
})(globalThis);
