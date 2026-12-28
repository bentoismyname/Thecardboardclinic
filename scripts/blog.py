"""Builds the static blog pages in blog/ and the public sitemap.
Run: python3 -I scripts/blog.py   (from the project folder), then commit blog/ and sitemap.xml.
To add a post, prepend to POSTS and run again."""
import html, json, os, re
from datetime import date

SITE = "https://www.thecardboardclinic.com"
WA = "https://wa.me/6598221113"

POSTS = [
dict(
 slug="pack-pokemon-cards-singapore-meetups",
 title="How to Pack Pokémon Cards for a Meetup in Singapore",
 published="2026-12-28",
 seo_title="How to Pack Pokémon Cards for Singapore Meetups",
 desc="Taking Pokémon cards to a trade in Singapore? Choose a sleeve, top loader or binder, pack for rain and check the card with the buyer before handing it over.",
 kicker="Trading in person",
 image="/assets/collector-workbench.webp",
 alt="Illustration of a collector holding a card in a rigid holder",
 size=(736, 482),
 lede="For a single card, pack a soft sleeve, a rigid top loader and a resealable outer bag. Bring a spare sleeve and holder for the card you’ll take home. That last step is easy to miss when you’re heading out for a trade.",
 body="""
<h2>What to pack for the MRT ride</h2>
<p>Imagine you’re bringing a binder to a weekend card show and have already agreed to sell one foil card. Pack that card separately. You can hand it over without balancing an open binder on your knees or pulling cards out in a queue.</p>
<ul>
<li><strong>One agreed trade.</strong> Check the sleeve for grit and the holder for cracks. Slip the card into the sleeve and guide the sleeved card into the top loader. If a corner catches, stop and try a roomier holder. Keep adhesive away from the opening.</li>
<li><strong>Several singles.</strong> Use individual holders in a small box. Fill empty space beside the holders with a clean divider so they stay upright. The lid should close without pressing on them.</li>
<li><strong>A binder for browsing.</strong> Check that each card sits fully inside its pocket before closing the binder. Keep loose top loaders outside the covers. Their edges can press against the cards underneath.</li>
</ul>
<h2>Keep rain and pressure out of the bag</h2>
<p>Put the closed holders or binder in a dry, resealable bag before you leave. Give your umbrella and water bottle a separate compartment. On a crowded train, keep the cards away from the side of your bag that rests against a seat or railing.</p>
<p>If you see droplets on the outside of the bag when you leave an air-conditioned mall, wait until the bag is dry before opening it. If the card itself looks damp, pause the trade and <a href="/water-damaged-pokemon-cards-singapore/">check for signs of water damage</a> before trying to remove it.</p>
<h2>Check the card together at the meetup</h2>
<ol>
<li>Find a dry table with room for both holders. Match the set number and language to the listing.</li>
<li>Compare the corners and foil with the <a href="/how-to-photograph-pokemon-cards/">photos taken before the trip</a>. A line on the plastic can look like a scratch on the artwork.</li>
<li>If you disagree about a mark, ask the owner to show the card outside the holder if it slides out freely. Move the light across the surface. Use the <a href="/pokemon-card-damage-guide-singapore/">visual damage guide</a> to name what you see.</li>
<li>Agree on the condition and whether the holder goes with the card. Repack both sides of the trade before leaving the table.</li>
</ol>
<p>Buying a card with a known flaw? Keep the seller’s close-up handy and use the <a href="/inspect-pokemon-cards-before-buying/">inspection checklist</a> to check the rest of the card too.</p>
""",
 faq=[
  ("Can I carry a sleeved Pokémon card in my wallet?", "A sleeve leaves the card free to bend when you sit down. Use a rigid holder in a separate compartment where keys and coins cannot press against it."),
  ("What if the seller wants to keep the top loader?", "Bring a clean spare holder that fits the sleeved card. Ask before the meetup so you can arrange for the card to stay protected throughout the exchange."),
  ("Should I take a warped foil card to a meetup?", "Show the other collector a side view first. If a standard holder would force the card flat, use a deeper protective box with room for the curve or postpone the handover.")
 ]),
dict(
 slug="can-a-dented-pokemon-card-be-fixed",
 title="Can a Dented Pokémon Card Be Fixed?",
 published="2026-11-27",
 modified="2026-12-21",
 seo_title="Can a Dented Pokémon Card Be Fixed? Before & After",
 desc="See a Pokémon card before and after dent repair. Learn how to spot a lifted corner and estimate the cost of dent reduction in Singapore.",
 kicker="Dents",
 image="/assets/cases/case-02-before.webp",
 alt="Dent near the edge of a Pokémon card before treatment",
 size=(534, 788),
 after_alt="Same Pokémon card edge after dent reduction",
 after_image="/assets/cases/case-02-after.webp",
 caption="Look just below the small ® beside the yellow lettering. The dark line in the blue area is less visible after dent reduction on this card.",
 lede="A shallow dent in a Pokémon card can often be made less visible. A deep impact can break the paper fibres and leave a lasting mark. To see the shape of the dent, keep the card still and move a lamp to one side.",
 body="""
<h2>Is it a dent, a crease or a surface mark?</h2>
<p>Watch how the shadow changes as you move the light. Check both sides of the card without pressing on the mark.</p>
<ul>
<li><strong>A small dip</strong> with a shadow at one edge suggests a dent. Look along the border for a second mark where the card may have taken a knock.</li>
<li><strong>A narrow ridge</strong> running across the card may be a <a href="/blog/creased-trading-card-repair/">crease or fold</a>. Check whether the line also shows on the back.</li>
<li><strong>A cloudy patch</strong> on a flat surface could be residue or wear. See <a href="/pokemon-card-cleaning-singapore/">which marks may respond to cleaning</a> before trying to rub it off.</li>
</ul>

<h2 id="corner-repair">Can a lifted Pokémon card corner be repaired?</h2>
<p>Look at the corner from the side before deciding it needs dent repair. A dent leaves a dip in the card. With a lifted corner, one layer sits above the others and may catch on the opening of a sleeve. A white speck on an otherwise flat corner can be a spot where the print has worn away.</p>
<p>See our <a href="/pokemon-card-corner-edge-repair-singapore/">corner and edge repair photos</a> to compare a lifted layer with a compressed edge. If the print is missing, flattening the corner won’t restore the colour. If a line runs in from the corner and shows through on the back, check the <a href="/blog/creased-trading-card-repair/">examples of a folded or creased card</a>.</p>
<div class="bl-note"><strong>For a corner assessment</strong> send a close-up looking along the edge and a second photo from above. Keep the card supported. If the corner catches in a sleeve, stop before pulling it through.</div>

<h2>Can I press out a card dent at home?</h2>
<p>A stack of books puts pressure on the whole card, including the raised edges around a dent. Steam can leave water marks, and heat can damage the finish on a foil card. Keep the card supported while you photograph it and avoid pressing the dent with a fingernail.</p>
<p>Compare the outline of your dent with this <a href="/portfolio/pokemon-card-edge-dent/">edge dent before and after treatment</a>. A similar shape can still have a different outcome depending on the depth of the impact and the condition of the coating.</p>

<h2 id="repair-cost">How much does Pokémon card dent repair cost in Singapore?</h2>
<p>Check the <a href="/pokemon-card-dent-repair-singapore/#prices">starting rate for dent reduction</a>. For a closer estimate, enter the card’s current ungraded value in the <a href="/#pricing">repair calculator</a> and select <strong>Dent / Indent Reduction</strong>.</p>
<p>If the same knock left a dent and a lifted corner, send a photo showing both marks together. We’ll check whether the corner needs separate work before quoting.</p>

<div class="bl-note"><strong>Thinking about grading?</strong> Grading companies make their own decisions, and some treatments may lead a grader to treat a card as altered. Read <a href="/blog/card-restoration-and-grading/">our guide to restoration and grading</a> before you decide, and ask us about your specific card.</div>

<h2 id="assessment">How to photograph a dent for assessment</h2>
<ol>
<li>Take one full photo of the front and one of the back in even light.</li>
<li>Move the lamp to the side until the dip casts a shadow. Take a close-up that includes the nearest edge or a recognisable part of the artwork.</li>
<li><a href="WA_LINK">Send the photos on WhatsApp</a> for a free assessment. Include the card’s ungraded value if you know it. We’ll explain what could improve and confirm the price before work starts.</li>
</ol>
""",
 faq=[
  ("Can a dent in a Pokémon card be completely removed?", "Sometimes it becomes invisible to the eye, but more often it is reduced rather than erased. Deep dents where the paper fibres have broken usually leave a trace. We tell you what is realistic from photos before any work starts."),
  ("Is it safe to fix a card dent at home?", "Home methods such as steam, heat or heavy books can work on some cards, but they often cause water marks, coating damage or warping, especially in humid weather. If the card matters to you, get an opinion first."),
  ("How much does card dent repair cost in Singapore?", "The estimate depends on the card’s current ungraded value. Check the dent reduction rate on our restoration page, then use the homepage calculator to estimate the cost in Singapore dollars."),
  ("Will fixing a dent help my card get a better grade?", "No grade is ever guaranteed. Grading companies decide independently, and some treatments may lead a card to be treated as altered. We explain the possible grading implications for your card before you agree to anything."),
 ],
),
dict(
 slug="creased-trading-card-repair",
 title="Can You Fix a Creased Pokémon Card?",
 published="2026-11-27",
 modified="2026-12-21",
 seo_title="Can You Fix a Creased Pokémon Card? Before & After",
 desc="Compare a Pokémon card before and after crease repair. See why a white line may remain and when to ask about minor or complex repairs in Singapore.",
 kicker="Creases",
 image="/assets/cases/case-03-before.webp",
 alt="Fine crease below the Pokémon logo before treatment",
 size=(534, 788),
 after_alt="Same area below the Pokémon logo after crease reduction",
 after_image="/assets/cases/case-03-after.webp",
 caption="Follow the bottom of the Pokémon logo in both photos. The fine crease beneath it catches less light after treatment. A trace may still show at another angle.",
 lede="A light surface crease can often be softened. A hard fold usually leaves a line. If you see white where the print has cracked, flattening the card won’t bring that colour back.",
 body="""
<h2>Is the line a crease or a dent?</h2>
<p>Shine a light across the surface. A crease often has a ridge on one side of the line and a dip on the other. If you see a single low spot, compare it with <a href="/blog/can-a-dented-pokemon-card-be-fixed/">a dented Pokémon card</a>. Avoid running a finger along the mark.</p>

<h2>The four kinds of crease</h2>
<h3>1. Light surface creases</h3>
<p>The line shows mainly under angled light and the print looks intact. Reducing the ridge can soften the shadow, as in the <a href="/portfolio/pokemon-card-surface-crease/">surface crease example</a>.</p>
<h3>2. Hard creases</h3>
<p>You can see the fold straight on, sometimes on both faces of the card. Even if the ridge sits flatter after treatment, a line may remain where the paper fibres broke.</p>
<h3>3. Creases with whitening or cracked ink</h3>
<p>When a fold is sharp enough, the ink and coating crack and the white paper underneath shows through as a thin line. Flattening the crease can make it much less obvious, but the missing ink does not grow back. We will not repaint or recolour a card to hide it.</p>
<h3>4. Layer separation</h3>
<p>Check the edge where the fold ends. If you see a gap between layers or a corner lifting away, avoid squeezing it shut. Take an edge-on photo so we can assess the split.</p>

<h2 id="repair-cost">What does crease repair cost in Singapore?</h2>
<p>Compare the <a href="/pokemon-card-crease-repair-singapore/#prices">rates for minor and complex crease reduction</a>. For a fine surface line, enter the card’s ungraded value in the <a href="/#pricing">repair calculator</a> and select <strong>Minor Crease Reduction</strong>. For a deep fold or split layers, send photos first so we can check which rate applies.</p>
<p>If you’re planning to submit the card for grading, read <a href="/blog/card-restoration-and-grading/#psa">how PSA treats crease pressing</a> before deciding whether the improvement in appearance is worth the cost.</p>

<h2 id="assessment">How to photograph a crease for assessment</h2>
<ol>
<li>Keep the card flat on a clean surface. Avoid bending it back, wetting it or using an iron.</li>
<li>Photograph the front and back straight on. Take a second close-up with the light coming from one side so the height of the ridge is visible.</li>
<li><a href="WA_LINK">Send the photos on WhatsApp</a> for a free assessment. Mention whether the line shows on both sides or reaches the edge.</li>
</ol>
""",
 faq=[
  ("Can a creased Pokémon card be fixed?", "A light crease may become less visible. A hard fold usually leaves a trace, and any colour lost where the ink cracked will still be missing."),
  ("Can you fix whitening on a crease?", "Flattening the crease can make whitening less obvious, but the missing ink does not come back. We do not repaint or recolour cards to hide it."),
  ("What is the difference between a dent and a crease?", "A dent is a squashed low spot in the paper. A crease is a fold line where the layers have been bent past the point of springing back, often with a ridge and a valley."),
  ("How long does crease repair take?", "It depends on the card and the crease. Treatment is done in stages with time to settle in between. Our queue page on the homepage shows current estimated waiting times."),
 ],
),
dict(
 slug="store-trading-cards-singapore-humidity",
 title="How to Store Trading Cards in Singapore's Humidity",
 published="2026-11-27",
 modified="2026-12-21",
 seo_title="How to Store Trading Cards in Singapore’s Humidity",
 desc="Learn why foil cards curl in Singapore’s humidity, how to use sleeves and dry boxes, and what to do if a trading card has already warped.",
 kicker="Storage",
 image="/assets/collector-workbench.webp",
 alt="Illustration of a collector holding a card in a rigid protective holder",
 size=(736, 482),
 lede="In Singapore, start with a soft sleeve and a rigid holder, then store your cards somewhere with steady humidity. If your foil cards curl every time you move them between an air-conditioned room and a humid one, the change in moisture may be the reason.",
 body="""
<h2>Why humidity is the enemy</h2>
<p>Paper takes in moisture when the air is damp and gives it back when the air is dry. As it does, it swells and shrinks. A trading card is made of several layers that do not all react at the same speed, so when humidity changes, one side of the card moves more than the other and the card curls.</p>
<ul>
<li><strong>Holo and foil cards curl most.</strong> The foil layer barely moves while the paper behind it swells, so foil cards often bow toward the front.</li>
<li><strong>Fast swings are worse than steady damp.</strong> Moving cards between an air-conditioned room and a humid one, again and again, is a common cause of curl.</li>
<li><strong>Long-term damp</strong> can lead to musty smells, surface spotting and sleeves sticking to the card.</li>
</ul>

<h2>What if a sleeve sticks to a card?</h2>
<p>Stop if the sleeve resists or a corner starts to lift. Leave it in place and take one photo straight on and another with light coming from the side. If you can see a cloudy patch, include the edge of the patch in the close-up.</p>
<p>Send the photos for a <a href="/pokemon-card-cleaning-singapore/">card cleaning assessment in Singapore</a> before peeling the sleeve away or rubbing the surface. A mark on the sleeve, residue on the card and wear to the finish can look similar through plastic.</p>

<h2>Choosing sleeves, toploaders and binders</h2>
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
<p>Use the <a href="/warped-pokemon-card-repair-singapore/">warped Pokémon card repair diagram</a> to compare a smooth bow with a sharp fold before sending photos.</p>
<p>Look along the long edge without pressing the card flat. A smooth bow across the whole foil card and a sharp bend across one corner call for different assessments. If the bend has a distinct ridge or a white line, compare it with these <a href="/blog/creased-trading-card-repair/">signs of a crease</a>.</p>
<p>For a curl, photograph the card edge-on against a straight reference such as the edge of a table. Note whether other foil cards in the same binder have curled, and whether you recently moved the binder between air conditioning and a warmer room. These details help us decide whether to start with storage changes.</p>
<p>A mild curl from humidity often relaxes on its own after a few days in a toploader in a steady, moderately dry place. Do not try to iron it, bend it back or put it in the fridge. If the curl stays, or the card has started to warp with ripples or soft areas, <a href="WA_LINK">send us photos on WhatsApp</a>. We assess each card individually. Review the <a href="/pokemon-card-restoration-singapore/">restoration options for warped cards</a> and <a href="/#pricing">estimate the cost of warping treatment</a> using its current ungraded value.</p>
""",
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
 modified="2026-12-28",
 seo_title="Does Card Restoration Affect PSA Grading? | Cardboard Clinic",
 desc="Considering repairs before sending a Pokémon or sports card to PSA, BGS or CGC? Learn why treatment may affect grading and what to ask before you decide.",
 kicker="Grading",
 image="/assets/portfolio-hero.webp",
 alt="A card under a digital microscope at the Cardboard Clinic workbench",
 size=(1672, 941),
 lede="Repairing a card can change how it looks without improving its grade. A grader may consider some treatments an alteration or decline to grade the card. Before you decide, ask yourself whether you’d still want the repair if the card stayed in your binder.",
 body="""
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

<h2>Should I clean my Pokémon card before PSA grading?</h2>
<p>If grading is your goal, pause before trying to remove a mark. Look at the card under two light angles. Is the line on the sleeve, in the foil or on the surface? A dent that casts a shadow needs a different assessment from a fingerprint. Rubbing the spot could leave a new scratch.</p>
<p>Photograph the mark first. Avoid solvents, polishing and pressing. If the card has already been treated, record what was done and check with the grading company before paying submission fees. Compare our <a href="/portfolio/pokemon-card-surface-haze-cleaning/">surface haze photos</a> to see how reflections change under light. Photos alone cannot establish grading eligibility.</p>
<p><a href="/pokemon-card-pre-grading-singapore/">Pre-grading assessment</a> · <a href="/pokemon-card-centering-calculator/">Centering calculator</a> · <a href="/pokemon-card-grading-checklist/">Grading checklist</a></p>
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

FOOT = f"""<footer class="bl-foot"><div class="wrap"><span>© 2026 Cardboard Clinic · Trading card repair in Singapore</span><span><a href="/">Home</a> · <a href="/about/">About Cardboard Clinic</a> · <a href="/#pricing">Pricing</a> · <a href="/portfolio/">Portfolio</a> · <a href="/blog/">Blog</a> · <a href="{WA}">WhatsApp 9822 1113</a></span></div></footer>
</body></html>
"""

def org():
    return {"@type": "Organization", "@id": SITE + "/#business", "name": "Cardboard Clinic", "url": SITE + "/", "logo": SITE + "/assets/logo.png"}

def article(p, others):
    url = f"{SITE}/blog/{p['slug']}/"
    images = [SITE + p["image"]]
    if "after_image" in p:
        images.append(SITE + p["after_image"])
    ld = [
        {"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["desc"],
         "@id": url + "#article", "url": url, "isPartOf": {"@id": SITE + "/blog/#blog"},
         "image": images, "datePublished": p["published"],
         "dateModified": p.get("modified", p["published"]), "articleSection": p["kicker"],
         "author": org(), "publisher": org(), "mainEntityOfPage": url, "inLanguage": "en-SG"},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]},
    ]
    width, height = p["size"]
    first = f'<img src="{p["image"]}" width="{width}" height="{height}" alt="{esc(p["alt"])}" fetchpriority="high">'
    if "after_image" in p:
        hero_img = f"""<figure class="bl-fig pair" id="before-after">
<div><span>Before</span>{first}</div>
<div><span>After</span><img src="{p['after_image']}" width="{width}" height="{height}" alt="{esc(p['after_alt'])}"></div>
<figcaption>{esc(p['caption'])} Results vary by card.</figcaption>
</figure>"""
    else:
        hero_img = f'<figure class="bl-fig">{first}</figure>'
    body = p["body"].replace("WA_LINK", WA)
    faq = "".join(f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in p["faq"])
    more = "".join(f'<li><a href="/blog/{o["slug"]}/">{esc(o["title"])}</a></li>' for o in others[:4])
    words = len(p["lede"].split()) + len(re.sub(r"<[^>]+>", " ", body).split())
    display_date = p.get("modified", p["published"])
    date_label = "Updated " if display_date != p["published"] else ""
    formatted_date = date.fromisoformat(display_date).strftime("%d %b %Y")
    return head(p["seo_title"], p["desc"], url, p["image"], p["alt"], p["size"], ld, p["published"]) + f"""<main class="bl-art">
<p class="bl-crumb"><a href="/">Home</a> › <a href="/blog/">Blog</a> › {esc(p['kicker'])}</p>
<span class="bl-eyebrow">{esc(p['kicker'])}</span>
<h1>{esc(p['title'])}</h1>
<p class="bl-meta">By <a href="/about/">Cardboard Clinic</a> · {date_label}<time datetime="{display_date}">{formatted_date}</time> · <span>{max(3, round(words/220))} min read</span></p>
<p class="bl-lede">{esc(p['lede'])}</p>
{hero_img}
{body}
<section class="bl-faq"><h2>Common questions</h2>{faq}</section>
<section class="bl-cta"><h2>Got a card that needs some help?</h2><p>Send clear photos of the front, back and the problem area. The first photo assessment is free, and we verify your signed approval for the quoted work before we begin.</p><a class="bl-btn" href="{WA}">WhatsApp us · 9822 1113</a><a class="bl-btn alt" href="/#pricing">See prices</a></section>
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
    cards = cards.replace('loading="lazy"', 'fetchpriority="high"', 1)
    return head("Pokémon and Trading Card Care Guides | Cardboard Clinic",
                "Compare dents, creases and lifted corners, learn how to store trading cards in Singapore’s humidity and check PSA’s rules before considering restoration.",
                url, "/assets/og-image.jpg", "Illustration of gloved hands cleaning a Pokémon card at the workbench", (1200, 675), ld) + f"""<main class="wrap">
<section class="bl-hero"><span class="bl-eyebrow">Cardboard Clinic blog</span><h1>Trading card care guides</h1><p>How to spot damage, store your cards in Singapore’s humidity and decide whether to repair a card before grading. Our guides draw on <a href="/portfolio/#case-studies">real repairs</a>. Learn <a href="/about/#standards">how we assess a result</a> before comparing your card.</p>
<nav class="bl-topics" aria-label="Common card care questions">
<a href="/blog/can-a-dented-pokemon-card-be-fixed/#corner-repair">Lifted corners</a>
<a href="/pokemon-card-cleaning-singapore/">Pokémon card cleaning</a>
<a href="/pokemon-card-restoration-singapore/">Card restoration</a>
<a href="/pokemon-card-dent-repair-singapore/">Dent repair</a>
<a href="/pokemon-card-crease-repair-singapore/">Crease repair</a>
<a href="/pokemon-card-corner-edge-repair-singapore/">Corner and edge repair</a>
<a href="/warped-pokemon-card-repair-singapore/">Warped card repair</a>
<a href="/pokemon-card-damage-guide-singapore/">Visual damage guide</a>
<a href="/pokemon-card-repair-assessment-singapore/">Free card repair assessment</a>
<a href="/pokemon-card-whitening-singapore/">White edges</a>
<a href="/pokemon-card-scratches-singapore/">Foil scratches</a>
<a href="/water-damaged-pokemon-cards-singapore/">Water damage</a>
<a href="/blog/store-trading-cards-singapore-humidity/#warped-cards">Warped foil cards</a>
<a href="/blog/card-restoration-and-grading/#psa">PSA grading rules</a>
<a href="/pokemon-card-repair-cost-singapore/">Repair costs in SGD</a>
<a href="/pokemon-card-tools/">Collector toolkit</a> · <a href="/pokemon-card-condition-checker/">Check card condition</a>
<a href="/pokemon-card-repair-cost-vs-value-singapore/">Is repair worth it?</a>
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
urls = ["", "partnerships/", "pokemon-card-grading-cost-calculator-singapore/", "pokemon-card-tools/", "pokemon-card-condition-checker/", "pokemon-card-condition-guide/", "damaged-pokemon-card-value/", "buying-damaged-pokemon-cards-singapore/", "inspect-pokemon-cards-before-buying/", "how-to-photograph-pokemon-cards/", "pokemon-card-factory-defects-vs-damage/", "pokemon-card-pre-grading-singapore/", "pokemon-card-centering-calculator/", "pokemon-card-grading-checklist/", "pokemon-card-repair-cost-vs-value-singapore/", "testimonials/", "pokemon-card-repair-assessment-singapore/", "pokemon-card-whitening-singapore/", "pokemon-card-scratches-singapore/", "water-damaged-pokemon-cards-singapore/", "pokemon-card-corner-edge-repair-singapore/", "warped-pokemon-card-repair-singapore/", "pokemon-card-damage-guide-singapore/", "about/", "portfolio/", "blog/", "pokemon-card-cleaning-singapore/", "pokemon-card-restoration-singapore/", "pokemon-card-repair-cost-singapore/", "pokemon-card-dent-repair-singapore/", "pokemon-card-crease-repair-singapore/"]
entries = [f"  <url><loc>{SITE}/{u}</loc></url>" for u in urls]
with open('index.html', encoding='utf-8') as source:
    bucket = re.search(r'supabaseUrl:"(https://[a-z0-9]+\.supabase\.co)"',source.read()).group(1) + '/storage/v1/object/public/portfolio-public/'
with open('scripts/case-studies.json', encoding='utf-8') as source:
    for study in json.load(source):
        photos = study['photos'] + ([study['detail']] if study.get('detail') else [])
        images = ''.join('<image:image><image:loc>'+html.escape((SITE if path.startswith('/') else bucket)+path)+'</image:loc></image:image>' for path,*_ in photos)
        entries.append(f"  <url><loc>{SITE}/portfolio/{study['slug']}/</loc><lastmod>{study.get('modified',study['date'])}</lastmod>{images}</url>")
for p in POSTS:
    lastmod = p.get("modified", p["published"])
    entries.append(f"  <url><loc>{SITE}/blog/{p['slug']}/</loc><lastmod>{lastmod}</lastmod></url>")
open("sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    "\n".join(entries) + "\n</urlset>\n")
print("built", len(POSTS), "posts")
