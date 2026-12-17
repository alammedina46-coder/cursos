var fs = require("fs");
var path = require("path");
var d = path.join(process.cwd(), "content", "facultades");
var faculties = fs.readdirSync(d, { withFileTypes: true }).filter(function(x) { return x.isDirectory(); }).map(function(x) { return x.name; }).sort();
console.log("Total facultades:", faculties.length);
for (var i = 0; i < faculties.length; i++) {
  var f = faculties[i];
  var cdir = path.join(d, f, "cursos");
  var nc = 0;
  if (fs.existsSync(cdir)) {
    nc = fs.readdirSync(cdir, { withFileTypes: true }).filter(function(x) { return x.isDirectory(); }).length;
  }
  console.log(f + ": " + nc + " cursos");
}
