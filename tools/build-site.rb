# Commit the generated HTML for branch-based GitHub Pages.
require 'fileutils'
require 'erb'
Dir.chdir(File.expand_path('..', __dir__))

INTERESTS = %w[Philosophy Psychology Trading Writing].freeze
TOPICS = [
  ['learning', 'Continual learning', 'What helps a neural network hold on to old memories as it forms new ones?'],
  ['credit', 'Credit assignment', 'When a reward arrives late, which earlier connections should change?'],
  ['imaging', 'Neuroimaging', 'I study how to trace nerve fibers through 3D images of the mouse brain.']
].freeze

def render(template, context)
  ERB.new(File.read("templates/#{template}.html.erb"), trim_mode: '-').result(context)
end

def page(path, title, template, topic: nil)
  home = path == 'index.html'
  body = render(template, binding)
  File.write(path, render('layout', binding))
  path
end

pages = [page('index.html', 'Home', 'home'), page('pages/cv.html', 'Curriculum vitae', 'cv')]
INTERESTS.each do |title|
  pages << page("pages/#{title.downcase}.html", title, 'interest')
end
TOPICS.each do |slug, title, _|
  pages << page("pages/#{slug}.html", title, 'research', topic: slug)
end

# Only copy public files. In particular, never serve the materials directory.
assets = %w[CNAME styles/index.css assets/site.js assets/mark.svg assets/icons.svg documents/Resume.pdf]
fonts = %w[fraunces nunito-sans caveat].flat_map do |name|
  ["assets/fonts/#{name}.woff2", "assets/fonts/#{name}-LICENSE.txt"]
end
FileUtils.rm_rf('_site')
(pages + assets + fonts).each do |path|
  target = File.join('_site', path)
  FileUtils.mkdir_p(File.dirname(target))
  FileUtils.cp(path, target)
end
puts "Built #{pages.size} pages in _site/"
