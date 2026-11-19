# Static pages are committed for branch-based GitHub Pages. No browser JavaScript.
require 'fileutils'
require 'erb'
ROOT = File.expand_path('..', __dir__)
Dir.chdir(ROOT)
NAV = '<nav aria-label="Main navigation"><a href="/">Home</a><a href="/#research">Research</a><a href="/documents/Resume.pdf">CV (PDF)</a><a href="/#interests">Interests</a><a href="mailto:bingfanwu@mail.ustc.edu.cn">Contact</a></nav>'
def page(title, body, home: false)
  nav = home ? NAV.sub('href="/"', 'href="/" aria-current="page"') : NAV
  ERB.new(File.read('templates/layout.html.erb')).result(binding)
end
intro = File.read('templates/home.html')
File.write('index.html', page('Home', intro, home: true))
%w[Philosophy Psychology Trading Writing].each do |title|
  File.write("pages/#{title.downcase}.html", page(title, "<section class=\"simple-page\"><p class=\"eyebrow\">Interests</p><h1>#{title}</h1><p>Under construction.</p></section>"))
end
File.write('pages/cv.html', page('Curriculum vitae', '<section class="simple-page"><p class="eyebrow">Academic background</p><h1>Curriculum vitae</h1><p><a href="/documents/Resume.pdf">Download my CV (PDF)</a></p><p>My education, research experience, selected coursework, and skills.</p></section>'))
# Explicit allowlist: private editorial sources never enter the preview output.
FileUtils.rm_rf('_site')
FileUtils.mkdir_p('_site')
%w[index.html CNAME assets/avatar.jpg pages/cv.html pages/philosophy.html pages/psychology.html pages/trading.html pages/writing.html].each do |path|
  target = File.join('_site', path)
  FileUtils.mkdir_p(File.dirname(target))
  FileUtils.cp(path, target)
end
FileUtils.mkdir_p('_site/styles')
FileUtils.cp('styles/index.css', '_site/styles')
FileUtils.mkdir_p('_site/documents')
FileUtils.cp('documents/Resume.pdf', '_site/documents')
puts 'Built static site in _site/'
