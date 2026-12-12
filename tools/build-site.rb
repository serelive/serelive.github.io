# Commit the generated HTML for branch-based GitHub Pages.
require 'fileutils'
require 'erb'
Dir.chdir(File.expand_path('..', __dir__))

INTERESTS = %w[Philosophy Psychology Trading Writing].freeze
BRANCHFOLD_URL = 'https://serelive.github.io/branchfold/'.freeze
TOPICS = {
  'learning' => 'Continual learning',
  'credit' => 'Temporal credit assignment',
  'imaging' => 'Fiber tractography with VISoR'
}.freeze

def render(template, context)
  ERB.new(File.read("templates/#{template}.html.erb"), trim_mode: '-').result(context)
end

def page(path, title, template, topic: nil)
  home = path == 'index.html'
  body = render(template, binding)
  File.write(path, render('layout', binding))
  path
end

pages = [
  page('index.html', 'Home', 'home'),
  page('pages/cv.html', 'Curriculum vitae', 'cv'),
  page('pages/branchfold.html', 'Branchfold', 'branchfold')
]
INTERESTS.each do |title|
  pages << page("pages/#{title.downcase}.html", title, 'interest')
end
TOPICS.each do |slug, title|
  pages << page("pages/#{slug}.html", title, 'research', topic: slug)
end

# Only copy public files. In particular, never serve the materials directory.
assets = %w[CNAME styles/index.css assets/site.js assets/branchfold.js assets/mark.svg assets/icons.svg assets/tracts.svg documents/Resume.pdf]
fonts = %w[inter source-serif-4].flat_map do |name|
  ["assets/fonts/#{name}.woff2", "assets/fonts/#{name}-LICENSE.txt"]
end
FileUtils.rm_rf('_site')
(pages + assets + fonts).each do |path|
  target = File.join('_site', path)
  FileUtils.mkdir_p(File.dirname(target))
  FileUtils.cp(path, target)
end
puts "Built #{pages.size} pages in _site/"
