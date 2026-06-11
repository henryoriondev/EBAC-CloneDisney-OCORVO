const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));

function styles() {
  return gulp
    .src("./src/styles/main.scss")
    .pipe(sass({ outputStyle: "compressed" }).on("error", sass.logError))
    .pipe(gulp.dest("./dist/css"));
}

function images() {
  return gulp
    .src("./src/images/**/*.{jpg,jpeg,png,webp,svg}", { encoding: false })
    .pipe(gulp.dest("./dist/images"));
}

function scripts() {
  return gulp
    .src("./src/scripts/main.js")
    .pipe(gulp.dest("./dist/js"));
}

function watch() {
  gulp.watch("./src/styles/**/*.scss", styles);
  gulp.watch("./src/scripts/**/*.js", scripts);
  gulp.watch("./src/images/**/*.{jpg,jpeg,png,webp,svg}", images);
}

exports.styles = styles;
exports.images = images;
exports.scripts = scripts;
exports.default = gulp.parallel(styles, images, scripts);
exports.watch = gulp.series(gulp.parallel(styles, images, scripts), watch);