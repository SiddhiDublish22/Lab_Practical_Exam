const fs = require('fs');
fs.readFile('input.txt','utf8',(err,data) => {
  if(err){
   console.log('File not found');
   return;
  }
  const lines = data.trim().split('\n').length;
  const words = data.trim().split(/\s+/).length;

  const result = "Total Lines: "+lines+ "\nTotal Words: "+words;

  fs.writeFile('output.txt',result, () => {
    console.log('Done');
  });
});