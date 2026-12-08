# Generates one SEO-optimized page per city in /areas from areas/areas.json,
# plus sitemap.xml. Run from the site folder:
#   powershell -ExecutionPolicy Bypass -File tools\build-areas.ps1
# Change $Site if the site is not served at the custom domain.
param([string]$Site = "https://casasanchezrealty.com")

$root = Split-Path -Parent $PSScriptRoot
$utf8 = New-Object Text.UTF8Encoding($false)
$areas = [IO.File]::ReadAllText((Join-Path $root "areas\areas.json"), [Text.Encoding]::UTF8) | ConvertFrom-Json

function Esc([string]$s) { [Net.WebUtility]::HtmlEncode($s) }
function Img([string]$id, [int]$w) { "https://images.unsplash.com/$($id)?w=$w&q=78&auto=format" }
function JsonStr([string]$s) { ($s | ConvertTo-Json) }

$phone = "+1-321-900-1799"
$mdash = [char]0x2014
$middot = [char]0x00B7

foreach ($a in $areas) {
  $n = $a.name
  $url = "$Site/areas/$($a.slug).html"
  $title = "$n, FL Homes for Sale & Real Estate | Casa Sanchez Realty"
  $desc = "Buy, sell or invest in $n, FL with Casa Sanchez Realty, bilingual local realtors, homes for sale and neighborhood guides. Se habla espa" + [char]0x00F1 + "ol."
  $heroImg = Img $a.hero 2000

  $highlights = ""
  $i = 0
  foreach ($h in $a.highlights) {
    $i++
    $highlights += @"
        <article class="service reveal">
          <span class="num">0$i.</span>
          <h3>$(Esc $h[0])</h3>
          <p>$(Esc $h[1])</p>
        </article>
"@
  }

  $hoods = ($a.neighborhoods | ForEach-Object { "<li>$(Esc $_)</li>" }) -join "`n          "

  $others = ($areas | Where-Object slug -ne $a.slug | ForEach-Object {
    "<a href=""$($_.slug).html"">$(Esc $_.name)</a>"
  }) -join "`n        "

  $faq = @(
    @("Do you have Spanish-speaking realtors in $($n)?", "Yes. Casa Sanchez Realty serves $n and all of Central Florida in English and Spanish, so you can buy or sell your home in the language you are most comfortable with."),
    @("What are popular neighborhoods in $($n)?", "Popular areas include " + (($a.neighborhoods | Select-Object -First 5) -join ", ") + ". Contact us and we will recommend neighborhoods that fit your budget, commute and lifestyle."),
    @("How do I sell my home in $($n)?", "Start with a free consultation. We prepare a market analysis for your $n home, advise on pricing and preparation, then market it with professional photography and wide online exposure."),
    @("Can you help me invest in $n real estate?", "Yes. We help investors evaluate long-term rentals, vacation rentals, multi-family and commercial property in $n and across $($a.county).")
  )
  $faqHtml = ($faq | ForEach-Object {
    "<details class=""step reveal""><summary>$(Esc $_[0])</summary><p>$(Esc $_[1])</p></details>"
  }) -join "`n          "
  $faqLd = ($faq | ForEach-Object {
    "{""@type"":""Question"",""name"":$(JsonStr $_[0]),""acceptedAnswer"":{""@type"":""Answer"",""text"":$(JsonStr $_[1])}}"
  }) -join ","

  $html = @"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f6f2ec">
  <title>$(Esc $title)</title>
  <meta name="description" content="$(Esc $desc)">
  <link rel="canonical" href="$url">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Casa Sanchez Realty">
  <meta property="og:title" content="$(Esc $title)">
  <meta property="og:description" content="$(Esc $desc)">
  <meta property="og:url" content="$url">
  <meta property="og:image" content="$(Img $a.hero 1200)">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="geo.region" content="US-FL">
  <meta name="geo.placename" content="$(Esc $n)">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://images.unsplash.com">
  <link rel="preload" as="image" href="$heroImg">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css">
  <link rel="icon" href="../images/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="../images/apple-touch-icon.png">
  <script type="application/ld+json">
  {"@context":"https://schema.org","@graph":[
    {"@type":"RealEstateAgent","@id":"$Site/#business","name":"Casa Sanchez Realty","url":"$Site/","telephone":"$phone","logo":"$Site/images/icon-512.png","image":"$(Img $a.hero 1200)","priceRange":"`$`$","knowsLanguage":["en","es"],
     "address":{"@type":"PostalAddress","streetAddress":"8803 Futures Dr, Suite 14B","addressLocality":"Orlando","addressRegion":"FL","postalCode":"32819","addressCountry":"US"},
     "areaServed":{"@type":"City","name":"$n, Florida"}},
    {"@type":"WebPage","@id":"$url","url":"$url","name":$(JsonStr $title),"description":$(JsonStr $desc),"about":{"@type":"City","name":"$n","containedInPlace":{"@type":"AdministrativeArea","name":"$($a.county), Florida"}}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"Home","item":"$Site/"},
      {"@type":"ListItem","position":2,"name":"Areas We Serve","item":"$Site/areas.html"},
      {"@type":"ListItem","position":3,"name":"$n","item":"$url"}]},
    {"@type":"FAQPage","mainEntity":[$faqLd]}
  ]}
  </script>
</head>
<body>

  <header class="site-header" id="top">
    <a href="../index.html" class="logo" aria-label="Casa Sanchez Realty home"><img class="logo-on-dark" src="../images/logo-horizontal-white.png" alt="Casa Sanchez Realty" width="262" height="60"><img class="logo-on-light" src="../images/logo-horizontal-dark.png" alt="" width="262" height="60"></a>
    <nav class="nav" aria-label="Main">
      <a href="../about.html">About</a>
      <a href="../areas.html">Areas</a>
      <a href="../search.html">Search Homes</a>
      <a href="../properties.html">Properties</a>
      <a href="../services.html">Services</a>
      <a href="../about.html#join">Careers</a>
      <a href="#contact">Contact</a>
    </nav>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
  </header>

  <main>
  <section class="hero hero-city" style="background-image:linear-gradient(rgba(30,27,23,.4),rgba(30,27,23,.5)),url('$heroImg')">
    <div class="hero-content reveal">
      <p class="kicker">$(Esc $a.county), Florida</p>
      <h1>$(Esc $n) Real Estate</h1>
      <p class="kicker">$(Esc $a.tagline)</p>
      <a href="#contact" class="btn btn-light">Talk to a $(Esc $n) Agent</a>
    </div>
  </section>

  <nav class="breadcrumb container" aria-label="Breadcrumb">
    <a href="../index.html">Home</a> <span>/</span> <a href="../areas.html">Areas We Serve</a> <span>/</span> <span aria-current="page">$(Esc $n)</span>
  </nav>

  <section class="section about">
    <div class="narrow center reveal">
      <p class="kicker">Living in $(Esc $n)</p>
      <h2 class="display"><em>Homes for Sale</em><br>in $(Esc $n), FL</h2>
      <p class="body-lg">$(Esc $a.intro)</p>
      <p class="body-lg">Whether you are buying your first home, selling, or investing, our bilingual $(Esc $n) realtors guide you from the first showing to closing. <em>Hablamos espa&ntilde;ol.</em></p>
    </div>
  </section>

  <section class="section tint">
    <div class="container">
      <p class="kicker center reveal">Why $(Esc $n)</p>
      <h2 class="display center reveal">What Makes $(Esc $n) <em>Home</em></h2>
      <div class="services">
$highlights
      </div>
    </div>
  </section>

  <section class="section split">
    <div class="split-img reveal" style="background-image:url('$(Img $a.hero 1400)')" role="img" aria-label="Home in $(Esc $n), Florida"></div>
    <div class="split-text reveal">
      <p class="kicker">Neighborhoods</p>
      <h2 class="display">Popular Areas<br><em>in $(Esc $n)</em></h2>
      <ul class="hood-list">
          $hoods
      </ul>
      <a href="#contact" class="link-arrow">Get a neighborhood guide &rarr;</a>
    </div>
  </section>

  <section class="section" id="listings">
    <div class="container">
      <h2 class="display reveal"><em>Featured</em> $(Esc $n) Listings</h2>
      <div class="listing-grid" id="listing-grid" data-area="$(Esc $n)"></div>
      <p class="fine" id="no-listings" hidden><a href="https://www.stellarmls.com/homes-for-sale/$($a.slug)-fl?referrer=272567371" target="_blank" rel="noopener">Search all $(Esc $n) homes for sale on Stellar MLS &rarr;</a> or <a href="#contact">contact us</a> for homes that are not yet online.</p>
    </div>
  </section>

  <section class="section tint">
    <div class="narrow">
      <p class="kicker center reveal">FAQ</p>
      <h2 class="display center reveal">$(Esc $n) Real Estate <em>Questions</em></h2>
      <div class="steps">
          $faqHtml
      </div>
    </div>
  </section>

  <section class="section join" id="contact" style="background-image:linear-gradient(rgba(30,27,23,.7),rgba(30,27,23,.7)),url('$(Img "photo-1600210492486-724fe5c67fb0" 1800)')">
    <div class="narrow center reveal">
      <p class="kicker light">Contact</p>
      <h2 class="display light">Ready to Move in <em>$(Esc $n)?</em></h2>
      <p>Tell us what you are looking for and a local agent will reply within one business day.</p>
      <a href="../contact.html" class="btn btn-light">Contact Casa Sanchez</a>
    </div>
  </section>

  <section class="section other-areas">
    <div class="container center">
      <p class="kicker">More Areas We Serve</p>
      <nav class="area-links" aria-label="Other areas">
        $others
      </nav>
    </div>
  </section>
  </main>

  <footer class="site-footer">
    <img class="footer-logo-img" src="../images/logo-white.png" alt="Casa Sanchez Realty logo" width="279" height="150" loading="lazy">
    <p class="kicker light">Realty &amp; Brokerage $middot Where Trust Turns into Legacy</p>
    <p class="footer-contact">8803 Futures Dr, Suite 14B, Orlando, FL 32819 $middot <a href="tel:+13219001799">(321) 900-1799</a> $middot <a href="mailto:yanet@casasanchezrealty.com">yanet@casasanchezrealty.com</a></p>
    <nav class="footer-nav">
      <a href="../about.html">About</a><a href="../areas.html">Areas</a><a href="../search.html">Search Homes</a><a href="../properties.html">Properties</a><a href="../services.html">Services</a><a href="../about.html#join">Careers</a><a href="../contact.html">Contact</a>
    </nav>
    <p class="legal">Licensed Real Estate Brokerage $middot License #3513288 $middot Equal Housing Opportunity<br>&copy; <span id="year"></span> Casa Sanchez Realty. All rights reserved.</p>
  </footer>

  <script src="../script.js"></script>
</body>
</html>
"@
  [IO.File]::WriteAllText((Join-Path $root "areas\$($a.slug).html"), $html, $utf8)
  Write-Host "areas/$($a.slug).html"
}

# sitemap.xml
$today = (Get-Date).ToString("yyyy-MM-dd")
$urls = @("$Site/", "$Site/about.html", "$Site/areas.html", "$Site/properties.html", "$Site/services.html", "$Site/contact.html", "$Site/search.html") + ($areas | ForEach-Object { "$Site/areas/$($_.slug).html" })
$sm = "<?xml version=""1.0"" encoding=""UTF-8""?>`n<urlset xmlns=""http://www.sitemaps.org/schemas/sitemap/0.9"">`n"
foreach ($u in $urls) { $sm += "  <url><loc>$u</loc><lastmod>$today</lastmod></url>`n" }
$sm += "</urlset>`n"
[IO.File]::WriteAllText((Join-Path $root "sitemap.xml"), $sm, $utf8)
Write-Host "sitemap.xml ($($urls.Count) URLs)"
