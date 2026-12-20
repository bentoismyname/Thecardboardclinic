"""Builds the static blog pages in blog/ and the public sitemap.
Run: python3 -I scripts/blog.py   (from the project folder), then commit blog/ and sitemap.xml.
To add a post, append to POSTS and run again."""
import html, json, os, re
from datetime import date

SITE = "https://www.thecardboardclinic.com"
WA = "https://wa.me/6598221113"

POSTS = [
dict(
 slug="can-a-dented-pokemon-card-be-fixed",
 title="Can a Dented Pokémon Card Be Fixed?",
 published="2026-11-27",
 modified="2026-12-20",
 seo_title="Can a Dented Pokémon Card Be Fixed? | Cardboard Clinic",
 desc="See a Pokémon card before and after dent reduction. Learn which pressure marks can improve, why deep dents may stay and how to photograph the damage.",
 kicker="Dents",
 image="/assets/cases/case-02-before.webp",
 alt="Dent near the edge of a Pokémon card before treatment",
 size=(534, 788),
 after_alt="Same Pokémon card edge after dent reduction",
 pair=("/assets/cases/case-02-before.webp", "/assets/cases/case-02-after.webp", "A real customer card with an edge dent, before and after treatment at Cardboard Clinic."),
 body="""
<p class="bl-lede">A shallow dent in a Pokémon card can often be made less visible. If the pressure broke the paper fibres, a mark may remain. Tilt the card under a lamp and look at the dent from the side. That’s the angle we’d like to see in your photo.</p>

<h2>What a dent really is</h2>
<p>A trading card is not a single sheet. It is several thin layers pressed together: a protective coating, the printed front, paper stock, a dark core layer and the printed back. When something presses into the card, such as a fingernail, the edge of a toploader or a heavy box, the paper fibres in those layers are squashed together. The ink and coating usually stay intact, but the surface now has a low spot that catches the light.</p>
<p>That is why a dent can look terrible under a lamp and almost disappear when you tilt the card. It is a change in shape, not missing material, and that is exactly why it can often be improved.</p>

<h3>The common types</h3>
<ul>
<li><strong>Surface indents:</strong> small pressure marks on the face, often from writing on something placed on top of the card.</li>
<li><strong>Edge dings:</strong> a dent along an edge, usually from the card being knocked or pushed into a sleeve or toploader.</li>
<li><strong>Corner dents:</strong> a corner pushed in or bent slightly, often with the layers starting to lift.</li>
<li><strong>Roller or print lines:</strong> lines from the factory. These are not damage and usually cannot be changed.</li>
</ul>

<h2 id="corner-repair">Can a lifted Pokémon card corner be repaired?</h2>
<p>Look at the corner from the side before deciding it needs dent repair. A dent leaves a dip in the card. With a lifted corner, one layer sits above the others and may catch on the opening of a sleeve. A white speck on an otherwise flat corner can be a spot where the print has worn away.</p>
<p>We can assess whether a lifted edge could sit flatter. If the print is missing, flattening the corner won’t restore the colour. If a line runs in from the corner and shows through on the back, check the <a href="/blog/creased-trading-card-repair/">examples of a folded or creased card</a>.</p>
<div class="bl-note"><strong>For a corner assessment</strong> send a close-up looking along the edge and a second photo from above. Keep the card supported. If the corner catches in a sleeve, stop before pulling it through.</div>

<h2>Why home fixes are risky</h2>
<p>You will find plenty of videos showing cards being steamed, put in the fridge, ironed or left under a pile of books. Some of them work on some cards. Many of them quietly cause new problems, especially in Singapore's humidity.</p>
<ul>
<li><strong>Water and steam</strong> can leave tide marks, cloud the surface coating or make the layers swell unevenly, which turns a small dent into a wavy card.</li>
<li><strong>Heat</strong> can soften the coating and the holofoil. On holo and full-art cards that can mean a change in texture that is far more obvious than the original dent.</li>
<li><strong>Heavy books</strong> spread pressure unevenly. The dent may soften, but the card can pick up a curl or new marks from the book's surface.</li>
<li><strong>Too much at once.</strong> Most damage happens when someone tries several fixes in a row on the same card.</li>
</ul>
<p>If a card is worth more to you than a few dollars, it is worth getting an opinion before trying anything.</p>

<h2>What professional dent reduction can do</h2>
<p>Professional dent reduction works with the card rather than against it: controlled moisture, gentle and even pressure, and plenty of time, with the card checked at every stage. The goal is to let the squashed fibres relax back toward their original shape without marking the surface or changing the card.</p>
""",
 pair_after=True,
 body2="""
<p>What to expect, honestly:</p>
<ul>
<li><strong>Reduced, not erased.</strong> Most dents can be made much less visible. Some disappear to the eye. Deep dents with broken fibres usually leave a trace.</li>
<li><strong>Every card is different.</strong> Card stock, coating, holofoil and the age of the dent all change the result, which is why we look at photos first.</li>
<li><strong>Time matters.</strong> Good results come from slow, controlled work, not a quick press.</li>
</ul>
<p>Compare the <a href="/portfolio/#edge-dent">edge dent before and after treatment</a> with the outline of your own card.</p>

<div class="bl-note"><strong>Thinking about grading?</strong> Grading companies make their own decisions, and some treatments may lead a grader to treat a card as altered. Read <a href="/blog/card-restoration-and-grading/">our guide to restoration and grading</a> before you decide, and ask us about your specific card.</div>

<h2>How to get your dented card assessed</h2>
<ol>
<li>Take clear photos of the front and the back, plus a close-up of the dent with a light coming in from the side so the dent shows up.</li>
<li><a href="WA_LINK">Send them to us on WhatsApp</a>. The first photo assessment is free.</li>
<li>We tell you honestly whether treatment is likely to help, and give you a clear price before any work starts. Review our <a href="/pokemon-card-restoration-singapore/">restoration options in Singapore</a>. For an estimate, enter the card’s ungraded value in the <a href="/#pricing">repair cost calculator</a> and choose dent reduction or corner lift reduction.</li>
</ol>
""",
 faq=[
  ("Can a dent in a Pokémon card be completely removed?", "Sometimes it becomes invisible to the eye, but more often it is reduced rather than erased. Deep dents where the paper fibres have broken usually leave a trace. We tell you what is realistic from photos before any work starts."),
  ("Is it safe to fix a card dent at home?", "Home methods such as steam, heat or heavy books can work on some cards, but they often cause water marks, coating damage or warping, especially in humid weather. If the card matters to you, get an opinion first."),
  ("How much does card dent repair cost in Singapore?", "Dent reduction has a set starting price, and structural work is scaled to the card's current ungraded value. You can see the starting prices and an estimate calculator on our pricing page, and we confirm a clear price before any work."),
  ("Will fixing a dent help my card get a better grade?", "No grade is ever guaranteed. Grading companies decide independently, and some treatments may lead a card to be treated as altered. We explain the possible grading implications for your card before you agree to anything."),
 ],
),
dict(
 slug="creased-trading-card-repair",
 title="Can You Fix a Creased Pokémon Card?",
 published="2026-11-27",
 modified="2026-12-20",
 seo_title="Pokémon Card Crease Repair | Cardboard Clinic Singapore",
 desc="Compare a Pokémon card before and after crease reduction. Learn how to spot a surface crease, a hard fold and whitening from cracked ink.",
 kicker="Creases",
 image="/assets/cases/case-03-before.webp",
 alt="Fine crease below the Pokémon logo before treatment",
 size=(534, 788),
 after_alt="Same area below the Pokémon logo after crease reduction",
 pair=("/assets/cases/case-03-before.webp", "/assets/cases/case-03-after.webp", "A real customer card with a surface crease, before and after treatment at Cardboard Clinic."),
 body="""
<p class="bl-lede">A light surface crease can often be softened. A hard fold usually leaves a line, especially if the ink has cracked. Look closely at the colour along the crease. If you see white where there used to be print, flattening the card won’t bring that colour back.</p>

<h2>Dent or crease?</h2>
<p>A dent is a low spot where the paper has been squashed. A crease is a line where the card has been folded, even slightly, so the layers have been bent past the point where they spring back. Hold the card at an angle to a light. A dent looks like a soft dip. A crease looks like a line, often with a ridge on one side and a valley on the other.</p>

<h2>The four kinds of crease</h2>
<h3>1. Light surface creases</h3>
<p>A faint line you mostly see under a light, with the coating and ink intact. These usually respond well to treatment and can often be made very hard to see.</p>
<h3>2. Hard creases</h3>
<p>A clear fold line you can see straight on and feel with a finger. These can usually be flattened and softened a lot, but the line rarely vanishes completely, because the fibres along the fold have been broken.</p>
<h3>3. Creases with whitening or cracked ink</h3>
<p>When a fold is sharp enough, the ink and coating crack and the white paper underneath shows through as a thin line. Flattening the crease can make it much less obvious, but the missing ink does not grow back. We will not repaint or recolour a card to hide it.</p>
<h3>4. Layer separation</h3>
<p>Bad folds and corner damage can split the card's layers apart, so the edge looks thick or the corner feels soft. This needs specialist work and an honest conversation about the likely result before anything is done.</p>
""",
 pair_after=True,
 body2="""
<h2>How to read the before-and-after photos</h2>
<p>On the card above, use the logo as a reference point. Look just below it in both photos. The change to look for is how sharply the light picks out the line. A repair can soften that ridge while leaving a trace you can still see at another angle.</p>
<p>For your own card, take a straight-on photo, then move the light to one side and take another from the same distance. Include the back of the card. If the line is clearly visible on both sides, mention that when you <a href="/#process">request a photo assessment</a>.</p>

<h2>What crease repair actually does</h2>
<p>Crease reduction uses the same principles as dent work: controlled moisture, careful, even pressure and patience. The aim is to relax the fold and bring the surface back to flat, so light no longer catches the line. It is slow work done in stages, with the card checked throughout.</p>
<ul>
<li><strong>What usually improves:</strong> the ridge and valley of the fold, how visible the line is at an angle, and how the card sits in a sleeve or toploader.</li>
<li><strong>What usually stays:</strong> whitening where ink has cracked off, any colour loss, and a faint trace of a hard fold.</li>
</ul>

<h2>Is it worth fixing?</h2>
<p>That depends on what the card means to you. Some collectors want a favourite card to look and sit right again. Others care mostly about grading, which brings in different questions. Read <a href="/blog/card-restoration-and-grading/">our guide to restoration and grading</a> before you decide.</p>
<p>A simple rule: if the crease bothers you every time you look at the card, and the photos suggest it is the treatable kind, it is usually worth asking.</p>

<h2>Before you do anything</h2>
<ul>
<li>Do not try to bend the card back the other way. That often doubles the damage.</li>
<li>Do not wet or iron the card.</li>
<li>Put it in a soft sleeve and a rigid toploader so the crease does not get worse.</li>
<li>Take photos of the front, the back, and the crease with light from the side, then <a href="WA_LINK">send them to us on WhatsApp</a> for a free first assessment.</li>
</ul>
<p>Compare a <a href="/portfolio/#surface-crease">surface crease before and after repair</a>. For an estimate, select minor crease reduction in the <a href="/#pricing">SGD calculator</a>. If the layers have started to separate, ask for a <a href="/pokemon-card-restoration-singapore/">restoration assessment</a> first.</p>
""",
 faq=[
  ("Can a creased Pokémon card be fixed?", "Many creases can be softened a lot, and light surface creases can often be made hard to see. Hard creases usually leave a faint trace, and whitening where the ink has cracked cannot be reversed."),
  ("Can you fix whitening on a crease?", "Flattening the crease can make whitening less obvious, but the missing ink does not come back. We do not repaint or recolour cards to hide it."),
  ("What is the difference between a dent and a crease?", "A dent is a squashed low spot in the paper. A crease is a fold line where the layers have been bent past the point of springing back, often with a ridge and a valley."),
  ("How long does crease repair take?", "It depends on the card and the crease. Treatment is done in stages with time to settle in between. Our queue page on the homepage shows current estimated waiting times."),
 ],
),
dict(
 slug="store-trading-cards-singapore-humidity",
 title="How to Store Trading Cards in Singapore's Humidity",
 published="2026-11-27",
 modified="2026-12-20",
 seo_title="How to Store Trading Cards in Singapore’s Humidity",
 desc="Learn why foil cards curl in Singapore’s humidity, how to use sleeves and dry boxes, and what to do if a trading card has already warped.",
 kicker="Storage",
 image="/assets/collector-workbench.webp",
 alt="Illustration of a collector holding a card in a rigid protective holder",
 size=(736, 482),
 pair=None,
 body="""
<p class="bl-lede">In Singapore, start with a soft sleeve and a rigid holder, then store your cards somewhere with steady humidity. If your foil cards curl every time you move them between an air-conditioned room and a humid one, the change in moisture may be the reason.</p>

<h2>Why humidity is the enemy</h2>
<p>Paper takes in moisture when the air is damp and gives it back when the air is dry. As it does, it swells and shrinks. A trading card is made of several layers that do not all react at the same speed, so when humidity changes, one side of the card moves more than the other and the card curls.</p>
<ul>
<li><strong>Holo and foil cards curl most.</strong> The foil layer barely moves while the paper behind it swells, so foil cards often bow toward the front.</li>
<li><strong>Fast swings are worse than steady damp.</strong> Moving cards between an air-conditioned room and a humid one, again and again, is a common cause of curl.</li>
<li><strong>Long-term damp</strong> can lead to musty smells, surface spotting and sleeves sticking to the card.</li>
</ul>

<h2>The basics: sleeves, toploaders and binders</h2>
<ul>
<li>Use a soft <strong>penny sleeve</strong> first, then a <strong>toploader</strong> or semi-rigid holder for anything you care about.</li>
<li>Choose acid-free, PVC-free sleeves and binder pages. Old PVC pages can leave residue on cards over time.</li>
<li>Do not overfill binder pockets or force cards into tight toploaders. That is how edge dents start.</li>
<li>Store toploaders and boxes upright, not under heavy stacks.</li>
</ul>

<h2>Control the air around your cards</h2>
<p>In Singapore, the single most useful thing you can do for a valuable collection is to keep it in a dry, steady place.</p>
<ul>
<li><strong>A dry box or dry cabinet</strong>, the kind used for cameras, works very well. Many collectors keep it at a moderate setting, roughly 45 to 55% relative humidity. Do not go very dry, as that can make cards brittle and curl the other way.</li>
<li><strong>A sealed box with silica gel packs</strong> is a cheap alternative. Use a small hygrometer to check the level, and dry out or replace the packs when they are saturated.</li>
<li>Keep cards away from windows, direct sun, the kitchen and bathroom, and the direct airflow of an air-conditioner.</li>
<li>When you take cards out of a dry box, let them settle in their sleeves before handling, rather than moving them back and forth all day.</li>
</ul>

<h2>Graded slabs are not immune</h2>
<p>A slab protects against handling, but the card inside still responds to humidity over time, and condensation can form if a slab moves quickly from a cold room into warm air. Store slabs upright in a dry, steady place too.</p>

<h2 id="warped-cards">Can a warped Pokémon card be repaired?</h2>
<p>Look along the long edge without pressing the card flat. A smooth bow across the whole foil card and a sharp bend across one corner call for different assessments. If the bend has a distinct ridge or a white line, compare it with these <a href="/blog/creased-trading-card-repair/">signs of a crease</a>.</p>
<p>For a curl, photograph the card edge-on against a straight reference such as the edge of a table. Note whether other foil cards in the same binder have curled, and whether you recently moved the binder between air conditioning and a warmer room. These details help us decide whether to start with storage changes.</p>
<p>A mild curl from humidity often relaxes on its own after a few days in a toploader in a steady, moderately dry place. Do not try to iron it, bend it back or put it in the fridge. If the curl stays, or the card has started to warp with ripples or soft areas, <a href="WA_LINK">send us photos on WhatsApp</a>. We assess each card individually. Review the <a href="/pokemon-card-restoration-singapore/">restoration options for warped cards</a> and <a href="/#pricing">estimate the cost of warping treatment</a> using its current ungraded value.</p>
""",
 pair_after=False,
 body2="",
 faq=[
  ("What humidity should trading cards be stored at?", "Many collectors aim for a moderate, steady level, roughly 45 to 55% relative humidity. Very dry storage can make cards brittle, and very damp storage leads to curl and spotting. Steady matters as much as the number."),
  ("Why do my holo Pokémon cards curl?", "The foil layer reacts to humidity differently from the paper behind it. When the paper swells in humid air and the foil does not, the card bows. Steady, moderately dry storage helps a lot."),
  ("Is a dry cabinet worth it for trading cards in Singapore?", "For a valuable collection, yes. A camera-style dry box or cabinet keeps humidity steady, which prevents most curl and warping. A sealed box with silica gel and a hygrometer is a cheaper alternative."),
  ("Can a warped card be flattened?", "Mild curl often relaxes in a toploader in steady conditions. Persistent warping can often be treated, case by case. Send photos for a free first assessment before trying anything at home."),
 ],
),
dict(
 slug="card-restoration-and-grading",
 title="Does Card Restoration Affect PSA Grading?",
 published="2026-11-27",
 modified="2026-12-20",
 seo_title="Does Card Restoration Affect PSA Grading? | Cardboard Clinic",
 desc="Considering repairs before sending a Pokémon or sports card to PSA, BGS or CGC? Learn why treatment may affect grading and what to ask before you decide.",
 kicker="Grading",
 image="/assets/portfolio-hero.webp",
 alt="A card under a digital microscope at the Cardboard Clinic workbench",
 size=(1672, 941),
 pair=None,
 body="""
<p class="bl-lede">Repairing a card can change how it looks without improving its grade. A grader may consider some treatments an alteration or decline to grade the card. Before you decide, ask yourself whether you’d still want the repair if the card stayed in your binder.</p>

<div class="bl-note">Cardboard Clinic is an independent service. We are not affiliated with PSA, BGS, CGC or any card publisher, and grading companies make their own decisions.</div>

<h2>Repair and grading are different goals</h2>
<p>Repair is about the card itself: easing a dent, softening a crease, cleaning a surface, flattening a curl, so the card looks and sits right again. Grading is a third party's opinion of a card's condition and authenticity at a point in time. A card can look much better after treatment and still not receive the grade its owner hoped for.</p>

<h2 id="psa">What PSA says about pressing and cleaning</h2>
<p>Yes, treatment can affect whether PSA assigns a numerical grade. Under <a href="https://www.psacard.com/gradingstandards">PSA’s grading standards</a>, two categories are particularly relevant when you’re considering a repair.</p>
<ul>
<li><strong>N5, Altered Stock.</strong> PSA lists work such as pressing a crease, restoring paper, removing scratches and increasing surface gloss. An improved appearance can still leave a card ineligible for a numerical grade.</li>
<li><strong>N7, Evidence of Cleaning.</strong> Examples include whitening a border or using a solution to lift certain stains. Before agreeing to <a href="/pokemon-card-cleaning-singapore/">surface cleaning</a>, ask what the mark is and how the proposed treatment could affect the finish.</li>
</ul>
<p>If a numerical grade is your priority, check the grader’s current rules before anyone works on the card. Ask for a record of any previous work and disclose it when submitting. BGS and CGC set their own standards.</p>

<h2>What we will and won't do</h2>
<ul>
<li>We <strong>do not</strong> trim, recolour, repaint or add fillers to cards.</li>
<li>We <strong>do not</strong> guarantee any grade, and we do not quote prices based on a hoped-for graded value. Our pricing uses the card's current ungraded value.</li>
<li>We <strong>do</strong> explain the possible grading implications for your specific card before any work, and every card needs your signed consent before treatment starts.</li>
<li>We <strong>do</strong> photograph and record the condition before and after, so you have an honest record of what was done.</li>
</ul>

<h2>Slab extraction</h2>
<p>If a graded card needs treatment, it has to come out of its slab first. Removing a card from a slab carries a small risk and permanently ends that grade, so we only do it with the owner's clear consent and an understanding of the risk.</p>

<h2>So, is restoration worth it before grading?</h2>
<p>It can be, when your main goal is a card that looks and feels right, and any grade is a bonus. It is usually not worth it if the whole point is to flip the card for a higher grade, because no outcome is guaranteed and the card may be flagged.</p>
<p>A good way to decide:</p>
<ol>
<li>Ask yourself whether you would be happy with the card after treatment even if it never went into a slab.</li>
<li>Check what the card is worth today, ungraded, not what it might be worth as a 10.</li>
<li><a href="WA_LINK">Send us photos on WhatsApp</a>. We will tell you honestly what treatment can do for that card and what it might mean for grading.</li>
</ol>
<p>More reading: <a href="/blog/can-a-dented-pokemon-card-be-fixed/">can a dented card be fixed?</a> and <a href="/blog/creased-trading-card-repair/">what crease repair can and can't do</a>.</p>
""",
 pair_after=False,
 body2="",
 faq=[
  ("Will restoring my card get it a higher PSA grade?", "No grade can be guaranteed. Grading companies decide independently, and some treatments may lead a card to be marked as altered or not graded. Restoration is best when you want the card itself to look right."),
  ("Can pressing a crease affect PSA grading?", "Yes. PSA lists crease pressing under N5, Altered Stock. If a numerical grade is your goal, review PSA’s current standards before agreeing to treatment."),
  ("Do you trim or recolour cards?", "No. We do not trim, recolour, repaint or add fillers to cards."),
  ("Can you remove a card from a graded slab?", "Yes, with the owner's consent. Removing a card from a slab carries a small risk and ends that grade permanently, so we explain this before doing it."),
 ],
),
]

def esc(s): return html.escape(s, quote=True)

def head(title, desc, url, image, alt, size, extra_ld, published=None):
    kind = "article" if published else "website"
    published_tag = f'<meta property="article:published_time" content="{published}">' if published else ""
    card = "summary_large_image" if size[0] > size[1] else "summary"
    return f"""<!DOCTYPE html>
<html lang="en-SG">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="{kind}"><meta property="og:site_name" content="Cardboard Clinic"><meta property="og:locale" content="en_SG">{published_tag}
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}{image}"><meta property="og:image:width" content="{size[0]}"><meta property="og:image:height" content="{size[1]}"><meta property="og:image:alt" content="{esc(alt)}">
<meta name="twitter:card" content="{card}"><meta name="twitter:title" content="{esc(title)}"><meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{SITE}{image}"><meta name="twitter:image:alt" content="{esc(alt)}">
<meta name="theme-color" content="#175c59">
<link rel="icon" type="image/png" href="/assets/favicon.png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Nunito:wght@700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/blog/blog.css">
{''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in extra_ld)}
</head>
<body>
<header class="bl-head"><div class="wrap"><a href="/" aria-label="Cardboard Clinic home"><img src="/assets/logo.png" width="208" height="73" alt="Cardboard Clinic"></a>
<nav class="bl-nav"><a class="bl-hide" href="/#pricing">Pricing</a><a class="bl-hide" href="/portfolio/">Portfolio</a><a class="on" href="/blog/">Blog</a><a class="bl-login" href="/#portal">Log in</a></nav></div></header>
"""

FOOT = f"""<footer class="bl-foot"><div class="wrap"><span>© 2026 Cardboard Clinic · Trading card repair in Singapore</span><span><a href="/">Home</a> · <a href="/#pricing">Pricing</a> · <a href="/portfolio/">Portfolio</a> · <a href="/blog/">Blog</a> · <a href="{WA}">WhatsApp 9822 1113</a></span></div></footer>
</body></html>
"""

def org():
    return {"@type": "Organization", "@id": SITE + "/#business", "name": "Cardboard Clinic", "url": SITE + "/", "logo": SITE + "/assets/logo.png"}

def article(p, others):
    url = f"{SITE}/blog/{p['slug']}/"
    ld = [
        {"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["desc"],
         "@id": url + "#article", "url": url, "isPartOf": {"@id": SITE + "/blog/#blog"},
         "image": SITE + p["image"], "datePublished": p["published"],
         "dateModified": p.get("modified", p["published"]), "articleSection": p["kicker"],
         "author": org(), "publisher": org(), "mainEntityOfPage": url, "inLanguage": "en-SG"},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]},
    ]
    pair = ""
    if p["pair"]:
        b, a, cap = p["pair"]
        pair = f'<figure class="bl-fig pair"><img src="{b}" width="{p["size"][0]}" height="{p["size"][1]}" alt="{esc(p["alt"])}" loading="lazy"><img src="{a}" width="{p["size"][0]}" height="{p["size"][1]}" alt="{esc(p["after_alt"])}" loading="lazy"><figcaption>{esc(cap)} Left: before. Right: after. Results vary by card.</figcaption></figure>'
    hero_img = "" if p["pair"] else f'<figure class="bl-fig"><img src="{p["image"]}" width="{p["size"][0]}" height="{p["size"][1]}" alt="{esc(p["alt"])}" fetchpriority="high"></figure>'
    body = p["body"] + (pair if p.get("pair_after") else "") + p["body2"]
    body = body.replace("WA_LINK", WA)
    faq = "".join(f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in p["faq"])
    more = "".join(f'<li><a href="/blog/{o["slug"]}/">{esc(o["title"])}</a></li>' for o in others)
    words = len(re.sub(r"<[^>]+>", " ", body).split())
    display_date = p.get("modified", p["published"])
    date_label = "Updated " if display_date != p["published"] else ""
    formatted_date = date.fromisoformat(display_date).strftime("%d %b %Y")
    return head(p["seo_title"], p["desc"], url, p["image"], p["alt"], p["size"], ld, p["published"]) + f"""<main class="bl-art">
<p class="bl-crumb"><a href="/">Home</a> › <a href="/blog/">Blog</a> › {esc(p['kicker'])}</p>
<span class="bl-eyebrow">{esc(p['kicker'])}</span>
<h1>{esc(p['title'])}</h1>
<p class="bl-meta">By Cardboard Clinic · {date_label}<time datetime="{display_date}">{formatted_date}</time> · {max(3, round(words/220))} min read</p>
{hero_img}{body}
<section class="bl-faq"><h2>Common questions</h2>{faq}</section>
<section class="bl-cta"><h2>Got a card that needs some help?</h2><p>Send clear photos of the front, back and the problem area. The first photo assessment is free, and you get a clear price before any work starts.</p><a class="bl-btn" href="{WA}">WhatsApp us · 9822 1113</a><a class="bl-btn alt" href="/#pricing">See prices</a></section>
<section class="bl-more"><h2>More from the blog</h2><ul>{more}</ul></section>
</main>
""" + FOOT

def index():
    url = f"{SITE}/blog/"
    ld = [{"@context": "https://schema.org", "@type": "Blog", "@id": url + "#blog", "name": "Cardboard Clinic Blog",
           "url": url, "publisher": org(), "inLanguage": "en-SG", "isPartOf": {"@id": SITE + "/#website"},
           "blogPost": [{"@type": "BlogPosting", "@id": f"{url}{p['slug']}/#article", "headline": p["title"],
                         "url": f"{url}{p['slug']}/", "datePublished": p["published"], "dateModified": p.get("modified", p["published"]),
                         "image": SITE + p["image"]} for p in POSTS]}]
    cards = "".join(f'<a class="bl-card" href="/blog/{p["slug"]}/"><img src="{p["image"]}" width="{p["size"][0]}" height="{p["size"][1]}" alt="{esc(p["alt"])}" loading="lazy"><div><small>{esc(p["kicker"])}</small><h2>{esc(p["title"])}</h2><p>{esc(p["desc"])}</p></div></a>' for p in POSTS)
    return head("Pokémon and Trading Card Care Guides | Cardboard Clinic",
                "Compare dents, creases and lifted corners, learn how to store trading cards in Singapore’s humidity and check PSA’s rules before considering restoration.",
                url, "/assets/og-image.jpg", "Illustration of gloved hands cleaning a Pokémon card at the workbench", (1200, 675), ld) + f"""<main class="wrap">
<section class="bl-hero"><span class="bl-eyebrow">Cardboard Clinic blog</span><h1>Trading card care guides</h1><p>How to spot damage, store your cards in Singapore’s humidity and decide whether to repair a card before grading.</p>
<nav class="bl-topics" aria-label="Common card care questions">
<a href="/blog/can-a-dented-pokemon-card-be-fixed/#corner-repair">Lifted corners</a>
<a href="/pokemon-card-cleaning-singapore/">Pokémon card cleaning</a>
<a href="/pokemon-card-restoration-singapore/">Card restoration</a>
<a href="/blog/store-trading-cards-singapore-humidity/#warped-cards">Warped foil cards</a>
<a href="/blog/card-restoration-and-grading/#psa">PSA grading rules</a>
<a href="/#pricing">Repair costs in SGD</a>
</nav></section>
<section class="bl-grid">{cards}</section>
</main>
""" + FOOT

os.makedirs("blog", exist_ok=True)
open("blog/index.html", "w").write(index())
for p in POSTS:
    os.makedirs(f"blog/{p['slug']}", exist_ok=True)
    open(f"blog/{p['slug']}/index.html", "w").write(article(p, [o for o in POSTS if o is not p]))

# Publication dates belong to the posts, not the live homepage or portfolio.
urls = ["", "portfolio/", "blog/", "pokemon-card-cleaning-singapore/", "pokemon-card-restoration-singapore/"]
entries = [f"  <url><loc>{SITE}/{u}</loc></url>" for u in urls]
for p in POSTS:
    lastmod = p.get("modified", p["published"])
    entries.append(f"  <url><loc>{SITE}/blog/{p['slug']}/</loc><lastmod>{lastmod}</lastmod></url>")
open("sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "\n".join(entries) + "\n</urlset>\n")
print("built", len(POSTS), "posts")
