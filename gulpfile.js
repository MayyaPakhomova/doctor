const gulp = require('gulp');
const sass = require('sass');
const gulpSass = require('gulp-sass')(sass);
const cleanCSS = require('gulp-clean-css');
const autoprefixer = require('gulp-autoprefixer');
const browserSync = require('browser-sync').create();
const uglify = require('gulp-uglify');
const babel = require('gulp-babel');
const sourcemaps = require('gulp-sourcemaps');
const concat = require('gulp-concat');
function getPhpUrl(args) {
  const optionIndex = args.findIndex((arg) => arg === '--php-port' || arg.startsWith('--php-port='));
  let value = '8000';
  if (optionIndex !== -1) {
    const option = args[optionIndex];
    value = option === '--php-port' ? args[optionIndex + 1] : option.slice('--php-port='.length);
  }
  const port = Number(value);
  if (!/^[0-9]+$/.test(value) || port < 1 || port > 65535) {
    throw new Error('--php-port: укажите номер порта от 1 до 65535.');
  }
  return 'http://localhost:' + port + '/';
}
const phpUrl = getPhpUrl(process.argv.slice(2));
gulp.task('server', function (done) {
  browserSync.init(
    {
      proxy: phpUrl,
      port: 8080,
      open: true,
      notify: false,
    },
    done,
  );
});
gulp.task('styles-dev', function () {
  return gulp
    .src('assets/scss/**/*.scss')
    .pipe(sourcemaps.init())
    .pipe(gulpSass().on('error', gulpSass.logError))
    .pipe(
      autoprefixer({
        overrideBrowserslist: ['last 2 versions', 'not dead', '> 0.5%'],
        cascade: false,
      }),
    )
    .pipe(
      cleanCSS({
        level: 1,
      }),
    )
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest('assets/css'))
    .pipe(browserSync.stream());
});
gulp.task('scripts-dev', function () {
  return gulp
    .src('assets/js/modules/*.js')
    .pipe(sourcemaps.init())
    .pipe(
      babel({
        presets: ['@babel/preset-env'],
      }),
    )
    .pipe(concat('index.js'))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest('assets/js'))
    .pipe(browserSync.stream());
});
gulp.task('watch', function () {
  gulp.watch('assets/scss/**/*.scss', gulp.series('styles-dev')).on('change', browserSync.reload);
  gulp.watch(['assets/js/**/*.js', '!assets/js/index.js', '!assets/js/index.js.map'], gulp.series('scripts-dev')).on('change', browserSync.reload);
  gulp.watch('assets/img/*.+(png|jpg|jpeg|gif|svg)').on('change', browserSync.reload);
  gulp.watch('./*.php').on('change', browserSync.reload);
});
gulp.task('default', gulp.parallel('watch', 'server', 'styles-dev', 'scripts-dev'));
const fs = require('fs');
const { execFileSync } = require('child_process');
gulp.task('build-php', function (done) {
  const source = fs.readFileSync('index.php', 'utf8');
  const result = source.replace(
    /include\s+\$_SERVER\['DOCUMENT_ROOT'\]\s*\.\s*'\/(head|header|footer)\.php';/g,
    (_, name) => {
      const content = fs.readFileSync(`${name}.php`, 'utf8');
      const phpOpen = execFileSync('php', ['-r', `
        $open = false;
        foreach (token_get_all(stream_get_contents(STDIN)) as $token) {
          if (!is_array($token)) continue;
          if ($token[0] === T_OPEN_TAG || $token[0] === T_OPEN_TAG_WITH_ECHO) $open = true;
          if ($token[0] === T_CLOSE_TAG) $open = false;
        }
        echo (int) $open;
      `], {
        input: content,
        encoding: 'utf8'
      }).trim() === '1';
      return '?>\n' + content + (phpOpen ? '\n' : '<?php ');
    }
  );
  fs.mkdirSync('dist', { recursive: true });
  fs.writeFileSync('dist/index.php', result);
  execFileSync('php', ['-l', 'dist/index.php'], { stdio: 'inherit' });
  done();
});