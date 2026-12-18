// Generated from the Claude Design canvas markup (Main.dc.html). Markup is unchanged; only converted to JSX.
import { Fragment } from 'react';

export default function renderTemplate(v) {
  const { accent, integrations, hub, moreProjects, showAi, showPf, showIm, goAi, goPf, goIm, projTabs, menuOpen, menuOpenBool, menuIcon, toggleMenu, closeMenu, iLabel, ishots, pLabel, pshots, shots, typed, waLink, waEnquiry, mailEnquiry, name, ptype, msg, onName, onType, onMsg, copyLabel, copyEmail, stats, marquee, services, stack, active, projects, steps, reasons } = v;
  return (
<div style={{"fontFamily": "Inter, system-ui, sans-serif", "color": "#0F172A", "background": "#F6F7FB", "lineHeight": "1.6"}}>

<div aria-hidden="true" className="cur"></div><div aria-hidden="true" className="cdot"></div>
<div aria-hidden="true" className="prog" style={{"position": "fixed", "top": "0", "left": "0", "right": "0", "height": "3px", "background": accent, "zIndex": "20"}}></div>

<a href={waLink} className="btn mag pulse" aria-label="Chat on WhatsApp" style={{"position": "fixed", "right": "24px", "bottom": "24px", "zIndex": "20", "width": "60px", "height": "60px", "borderRadius": "50%", "background": "#0F7A40", "display": "grid", "placeItems": "center", "textDecoration": "none"}}>
<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.7-4.7A8.6 8.6 0 1 1 8.1 19.6z"></path><path d="M9 9.2c.2 1.7 2.1 4 4.1 4.8l1.2-1 1.7.8c-.2 1-1 1.6-2 1.6-2.9 0-6.2-3.3-6.2-6.2 0-1 .6-1.8 1.6-2l.8 1.7z"></path></svg>
</a>

<div className="spot" style={{"background": "#0A0E1A", "color": "#E6E9F2", "position": "relative", "overflow": "hidden"}}>
<div aria-hidden="true" className="par par2" style={{"position": "absolute", "left": "10%", "top": "180px", "width": "520px", "height": "520px", "pointerEvents": "none"}}><div className="aur" style={{"width": "100%", "height": "100%", "borderRadius": "50%", "background": "radial-gradient(circle, rgba(52,81,230,.38), transparent 65%)"}}></div></div>
<div aria-hidden="true" className="par par3" style={{"position": "absolute", "right": "4%", "top": "360px", "width": "420px", "height": "420px", "pointerEvents": "none"}}><div className="aur" style={{"width": "100%", "height": "100%", "borderRadius": "50%", "background": "radial-gradient(circle, rgba(124,58,237,.3), transparent 65%)", "animationDelay": "-7s"}}></div></div>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "backgroundImage": "linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)", "backgroundSize": "56px 56px"}}></div>
<div aria-hidden="true" className="par par1" style={{"position": "absolute", "inset": "0", "pointerEvents": "none"}}>
<div className="orbit" style={{"position": "absolute", "right": "-260px", "top": "-260px", "width": "720px", "height": "720px", "borderRadius": "50%", "border": "1px dashed #2A3552"}}></div>
<div className="orbit" style={{"position": "absolute", "right": "-140px", "top": "-140px", "width": "480px", "height": "480px", "borderRadius": "50%", "border": "1px solid #1E2740"}}></div>
</div>

<header style={{"position": "sticky", "top": "0", "zIndex": "10", "background": "rgba(10,14,26,.82)", "backdropFilter": "blur(12px)", "borderBottom": "1px solid #1C2335"}}>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "14px 32px", "display": "flex", "flexWrap": "wrap", "gap": "12px 24px", "justifyContent": "space-between", "alignItems": "center"}}>
<a href="#top" style={{"display": "flex", "alignItems": "center", "gap": "12px", "textDecoration": "none", "color": "#FFFFFF"}}>
<img src="/images/avatar.webp" alt="Simal Chaudhari" style={{"width": "42px", "height": "42px", "borderRadius": "50%", "objectFit": "cover", "border": `2px solid ${accent}`}} />
<span style={{"display": "flex", "flexDirection": "column", "lineHeight": "1.2"}}><span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "17px"}}>Simal Chaudhari</span><span style={{"fontSize": "12px", "color": "#8C96AD"}}>Senior Full Stack Developer</span></span>
</a>
<nav className="nav navlinks" aria-label="Main" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "4px 26px", "fontSize": "15px", "fontWeight": "500", "color": "#A9B2C7"}}>
<a href="#about" style={{"textDecoration": "none", "padding": "10px 0"}}>About</a>
<a href="#services" style={{"textDecoration": "none", "padding": "10px 0"}}>Services</a>
<a href="#integrations" style={{"textDecoration": "none", "padding": "10px 0"}}>Integrations</a>
<a href="#stack" style={{"textDecoration": "none", "padding": "10px 0"}}>Tech stack</a>
<a href="#work" style={{"textDecoration": "none", "padding": "10px 0"}}>Projects</a>
<a href="#process" style={{"textDecoration": "none", "padding": "10px 0"}}>Process</a>
<a href="#faq" style={{"textDecoration": "none", "padding": "10px 0"}}>FAQ</a>
<a href="#contact" className="btn mag" style={{"textDecoration": "none", "display": "inline-flex", "alignItems": "center", "minHeight": "44px", "padding": "0 20px", "borderRadius": "999px", "background": "#FFFFFF", "color": "#0A0E1A", "fontWeight": "600"}}>Let's talk</a>
</nav>
<button type="button" className="menubtn" aria-label="Menu" aria-expanded={menuOpen} onClick={toggleMenu} style={{"width": "48px", "height": "48px", "borderRadius": "14px", "border": "1px solid #36405A", "background": "transparent", "color": "#FFFFFF", "alignItems": "center", "justifyContent": "center", "cursor": "pointer"}}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={menuIcon}></path></svg></button>
</div>
{menuOpenBool && (<>
<nav aria-label="Mobile" className="in" style={{"borderTop": "1px solid #1C2335", "padding": "8px 24px 20px", "display": "flex", "flexDirection": "column", "fontSize": "17px", "fontWeight": "500", "color": "#E6E9F2"}}>
<a href="#about" onClick={closeMenu} style={{"textDecoration": "none", "padding": "14px 0", "borderBottom": "1px solid #1C2335"}}>About</a>
<a href="#services" onClick={closeMenu} style={{"textDecoration": "none", "padding": "14px 0", "borderBottom": "1px solid #1C2335"}}>Services</a>
<a href="#integrations" onClick={closeMenu} style={{"textDecoration": "none", "padding": "14px 0", "borderBottom": "1px solid #1C2335"}}>Integrations</a>
<a href="#stack" onClick={closeMenu} style={{"textDecoration": "none", "padding": "14px 0", "borderBottom": "1px solid #1C2335"}}>Tech stack</a>
<a href="#work" onClick={closeMenu} style={{"textDecoration": "none", "padding": "14px 0", "borderBottom": "1px solid #1C2335"}}>Projects</a>
<a href="#process" onClick={closeMenu} style={{"textDecoration": "none", "padding": "14px 0", "borderBottom": "1px solid #1C2335"}}>Process</a>
<a href="#faq" onClick={closeMenu} style={{"textDecoration": "none", "padding": "14px 0", "borderBottom": "1px solid #1C2335"}}>FAQ</a>
<a href="#contact" onClick={closeMenu} style={{"marginTop": "16px", "textDecoration": "none", "display": "flex", "justifyContent": "center", "alignItems": "center", "minHeight": "52px", "borderRadius": "999px", "background": "#FFFFFF", "color": "#0A0E1A", "fontWeight": "600"}}>Let's talk</a>
</nav>
</>)}
</header>

<section id="top" style={{"position": "relative", "maxWidth": "1200px", "margin": "0 auto", "padding": "88px 32px 80px", "display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center"}}>
<div style={{"flex": "1 1 540px", "minWidth": "0"}}>
<div className="in" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "padding": "8px 16px 8px 12px", "border": "1px solid #263049", "borderRadius": "999px", "background": "rgba(255,255,255,.04)", "fontSize": "14px", "color": "#C9D0E0"}}>
<span className="pulse" style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#2DD4AA"}}></span>Open to new projects · Top Rated Plus on Upwork</div>
<h1 className="in" style={{"margin": "24px 0 0", "fontFamily": "'JetBrains Mono', monospace", "fontSize": "14px", "fontWeight": "500", "letterSpacing": "0", "color": "#9AABFF"}}>Simal Chaudhari — Senior Full Stack Developer (React, Next.js, Node.js, SaaS, AI &amp; Chrome Extensions)</h1>
<p className="in d1" style={{"margin": "16px 0 0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(40px, 5.4vw, 70px)", "lineHeight": "1.06", "letterSpacing": "-0.035em", "fontWeight": "600", "color": "#FFFFFF"}}>I design &amp; build<br /><span className="grad" style={{"whiteSpace": "nowrap"}}>{typed}</span><span className="blink" aria-hidden="true" style={{"color": "#9AABFF", "fontWeight": "400"}}>|</span><br />that scale.</p>
<p className="in d2" style={{"margin": "28px 0 0", "fontSize": "19px", "color": "#A9B2C7", "maxWidth": "580px"}}>Senior Full Stack Developer with 9+ years and 50+ completed projects, turning business requirements into secure, high-performance, production-ready software — React, Next.js, Node.js, TypeScript and Python.</p>
<div className="in d3" style={{"display": "flex", "flexWrap": "wrap", "gap": "12px", "marginTop": "40px"}}>
<a href="#contact" className="btn mag" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "54px", "padding": "0 28px", "background": accent, "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>Start your project
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
<a href={waLink} className="btn mag" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "54px", "padding": "0 26px", "border": "1px solid #36405A", "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>
<span style={{"width": "8px", "height": "8px", "borderRadius": "50%", "background": "#2DD4AA"}}></span>Chat on WhatsApp</a>
<a href="https://www.youtube.com/watch?v=nhr2d5YIcgA" className="btn mag" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "54px", "padding": "0 22px 0 8px", "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}><span className="pulse" style={{"width": "38px", "height": "38px", "borderRadius": "50%", "background": "#E11D48", "display": "grid", "placeItems": "center"}}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M8 5.5v13l11-6.5z"></path></svg></span>Watch my intro</a>
</div>
</div>

<div className="in d2" style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "justifyContent": "center", "padding": "24px 0"}}>
<div style={{"position": "relative", "width": "min(100%, 420px)"}}>
<div aria-hidden="true" className="orbit" style={{"position": "absolute", "inset": "-34px", "borderRadius": "40px", "border": "1px dashed #2E3A5C"}}></div>
<div className="tilt" style={{"position": "relative", "borderRadius": "32px", "padding": "3px", "background": `linear-gradient(150deg, ${accent}, #7C3AED 55%, #22D3EE)`, "boxShadow": "0 50px 100px -40px rgba(52,81,230,.75)"}}>
<div style={{"position": "relative", "borderRadius": "29px", "overflow": "hidden", "background": "linear-gradient(170deg, #F4F6FF 0%, #DCE3FF 55%, #AEBBFF 100%)", "aspectRatio": "4 / 5"}}>
<img src="/images/portrait.webp" alt="Simal Chaudhari, Senior Full Stack Developer" style={{"width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center top", "display": "block", "mixBlendMode": "multiply"}} />
<div aria-hidden="true" style={{"position": "absolute", "left": "0", "right": "0", "bottom": "0", "height": "40%", "background": "linear-gradient(transparent, rgba(10,14,26,.85))"}}></div>
<div style={{"position": "absolute", "left": "22px", "right": "22px", "bottom": "20px", "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "12px", "color": "#FFFFFF"}}>
<span style={{"display": "flex", "flexDirection": "column", "lineHeight": "1.25"}}><strong style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "22px", "fontWeight": "600"}}>Simal Chaudhari</strong><span style={{"fontSize": "14px", "color": "#C9D0E0"}}>Senior Full Stack Developer</span></span>
<span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "padding": "6px 12px", "borderRadius": "999px", "background": "rgba(45,212,170,.18)", "border": "1px solid rgba(45,212,170,.5)", "fontSize": "12px", "fontWeight": "600", "color": "#8EF0C4", "whiteSpace": "nowrap"}}><span className="pulse" style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#2DD4AA"}}></span>Available</span>
</div>
<div className="shine" aria-hidden="true"></div>
</div>
</div>
<div className="float par par2" style={{"position": "absolute", "left": "-44px", "bottom": "120px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "color": "#0F172A", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -16px rgba(0,0,0,.5)"}}>
<span style={{"width": "40px", "height": "40px", "borderRadius": "12px", "background": "#E3F9F2", "display": "grid", "placeItems": "center"}}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"></path></svg></span>
<span style={{"display": "flex", "flexDirection": "column", "lineHeight": "1.25"}}><strong style={{"fontSize": "15px"}}>100% Job Success</strong><span style={{"fontSize": "13px", "color": "#475569"}}>Top Rated Plus</span></span>
</div>
<div className="par par3" style={{"position": "absolute", "right": "-36px", "top": "36px", "display": "flex", "alignItems": "center", "gap": "10px", "background": "#1A2238", "border": "1px solid #2E3A5C", "color": "#FFFFFF", "borderRadius": "14px", "padding": "10px 14px", "boxShadow": "0 20px 40px -16px rgba(0,0,0,.6)", "fontSize": "13px", "fontWeight": "600"}}>
<span style={{"color": "#FFC97A", "fontFamily": "'JetBrains Mono', monospace"}}>6,000+</span> hours delivered</div>
<div className="par par1" style={{"position": "absolute", "right": "-28px", "top": "46%", "background": "#111729", "border": "1px solid #2E3A5C", "borderRadius": "14px", "padding": "12px 14px", "boxShadow": "0 20px 40px -16px rgba(0,0,0,.6)", "fontFamily": "'JetBrains Mono', monospace", "fontSize": "12px", "lineHeight": "1.7", "color": "#D7DCEA"}}><span style={{"color": "#C792EA"}}>const</span> stack = [<br />&nbsp;&nbsp;<span style={{"color": "#A5E3B5"}}>'React'</span>, <span style={{"color": "#A5E3B5"}}>'Next.js'</span>,<br />&nbsp;&nbsp;<span style={{"color": "#A5E3B5"}}>'Node.js'</span>, <span style={{"color": "#A5E3B5"}}>'AI'</span><br />];<span className="blink" style={{"display": "inline-block", "width": "7px", "height": "13px", "background": "#9AABFF", "verticalAlign": "-2px", "marginLeft": "3px"}}></span></div>
</div>
</div>
</section>

<section aria-label="Key figures" style={{"position": "relative", "maxWidth": "1200px", "margin": "0 auto", "padding": "0 32px 72px"}}>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "16px"}}>
{(stats).map((st, __i) => (<Fragment key={__i}>
<div className="in d3 tilt" style={{"position": "relative", "background": "rgba(255,255,255,.04)", "border": "1px solid #222B42", "borderRadius": "18px", "padding": "24px 26px"}}><div className="shine" aria-hidden="true"></div>
<div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "38px", "fontWeight": "600", "letterSpacing": "-0.02em", "color": "#FFFFFF", "whiteSpace": "nowrap", "fontVariantNumeric": "tabular-nums"}}>{st.value}</div>
<div style={{"fontSize": "14px", "color": "#A9B2C7"}}>{st.label}</div>
</div>
</Fragment>))}
</div>
</section>

<section aria-label="Recent products" style={{"position": "relative", "maxWidth": "1200px", "margin": "0 auto", "padding": "0 32px 56px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 16px"}}>
<span style={{"fontSize": "14px", "color": "#8C96AD", "marginRight": "8px"}}>Recent products I've built:</span>
<a href="#work" onClick={goAi} className="btn" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "44px", "padding": "0 18px", "border": "1px solid #263049", "borderRadius": "999px", "background": "rgba(255,255,255,.04)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "fontSize": "15px"}}><span style={{"width": "8px", "height": "8px", "borderRadius": "50%", "background": "#9AABFF"}}></span>AI Fluency · ISCA</a>
<a href="#work" onClick={goPf} className="btn" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "44px", "padding": "0 18px", "border": "1px solid #263049", "borderRadius": "999px", "background": "rgba(255,255,255,.04)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "fontSize": "15px"}}><span style={{"width": "8px", "height": "8px", "borderRadius": "50%", "background": "#F472B6"}}></span>Plusfive</a>
<a href="#work" onClick={goIm} className="btn" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "44px", "padding": "0 18px", "border": "1px solid #263049", "borderRadius": "999px", "background": "rgba(255,255,255,.04)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "fontSize": "15px"}}><span style={{"width": "8px", "height": "8px", "borderRadius": "50%", "background": "#FB923C"}}></span>IntecoMart</a>
</section>

<div aria-hidden="true" style={{"position": "relative", "borderTop": "1px solid #1C2335", "padding": "22px 0", "overflow": "hidden"}}>
<div className="marq" style={{"display": "flex", "gap": "48px", "width": "max-content", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "20px", "fontWeight": "500", "color": "#6E7891", "whiteSpace": "nowrap"}}>
{(marquee).map((m, __i) => (<Fragment key={__i}><span style={{"display": "inline-flex", "alignItems": "center", "gap": "48px"}}>{m}<span style={{"color": "#3A4560"}}>✦</span></span></Fragment>))}
</div>
</div>
</div>

<section id="about" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "112px 32px 0", "display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center"}}>
<div className="reveal" style={{"flex": "0 1 380px", "minWidth": "0", "position": "relative"}}>
<div className="tilt" style={{"position": "relative", "overflow": "hidden", "background": "#0A0E1A", "color": "#FFFFFF", "borderRadius": "28px", "padding": "40px 32px 32px", "display": "flex", "flexDirection": "column", "alignItems": "center", "textAlign": "center", "gap": "14px", "boxShadow": "0 40px 80px -40px rgba(15,23,42,.6)"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "backgroundImage": "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", "backgroundSize": "40px 40px"}}></div>
<div aria-hidden="true" className="orbit" style={{"position": "absolute", "left": "50%", "top": "24px", "width": "220px", "height": "220px", "marginLeft": "-110px", "borderRadius": "50%", "border": "1px dashed #3A4A80"}}></div>
<div style={{"position": "relative", "width": "172px", "height": "172px", "borderRadius": "50%", "padding": "5px", "background": accent, "boxShadow": "0 20px 50px -15px rgba(52,81,230,.7)"}}>
<img src="/images/avatar.webp" alt="Portrait of Simal Chaudhari" style={{"width": "100%", "height": "100%", "borderRadius": "50%", "objectFit": "cover", "display": "block", "border": "4px solid #0A0E1A", "boxSizing": "border-box"}} />
<span className="pulse" aria-hidden="true" style={{"position": "absolute", "right": "12px", "bottom": "12px", "width": "22px", "height": "22px", "borderRadius": "50%", "background": "#2DD4AA", "border": "4px solid #0A0E1A"}}></span>
</div>
<div style={{"position": "relative", "marginTop": "6px"}}>
<div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "26px", "fontWeight": "600"}}>Simal Chaudhari</div>
<div style={{"fontSize": "15px", "color": "#A9B2C7"}}>Senior Full Stack Developer</div>
</div>
<div style={{"position": "relative", "display": "flex", "flexWrap": "wrap", "justifyContent": "center", "gap": "8px"}}>
<span style={{"fontSize": "12px", "fontWeight": "600", "padding": "6px 12px", "borderRadius": "999px", "background": "#1D2647", "color": "#C7D0FF"}}>Top Rated Plus</span>
<span style={{"fontSize": "12px", "fontWeight": "600", "padding": "6px 12px", "borderRadius": "999px", "background": "#123A2B", "color": "#8EF0C4"}}>100% Job Success</span>
<span style={{"fontSize": "12px", "fontWeight": "600", "padding": "6px 12px", "borderRadius": "999px", "background": "#2A2410", "color": "#FFD99A"}}>9+ years</span>
</div>
<div style={{"position": "relative", "width": "100%", "display": "flex", "gap": "10px", "marginTop": "8px"}}>
<a href="https://wa.me/917567219894" className="btn" style={{"flex": "1", "display": "inline-flex", "justifyContent": "center", "alignItems": "center", "minHeight": "48px", "borderRadius": "999px", "background": "#0F7A40", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "15px", "textDecoration": "none"}}>WhatsApp</a>
<a href="mailto:simalchaudhari20496@gmail.com" className="btn" style={{"flex": "1", "display": "inline-flex", "justifyContent": "center", "alignItems": "center", "minHeight": "48px", "borderRadius": "999px", "background": "#FFFFFF", "color": "#0A0E1A", "fontWeight": "600", "fontSize": "15px", "textDecoration": "none"}}>Email me</a>
</div>
</div>
</div>
<div className="reveal" style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
<p style={{"margin": "0", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>About me</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 4vw, 48px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>Turning business requirements into reliable, production-ready software.</h2>
<p style={{"margin": "0", "fontSize": "17px", "color": "#475569"}}>I'm Simal, a Senior Full Stack Developer with 9+ years of professional experience building SaaS platforms, web applications, AI-powered solutions, Chrome Extensions and WordPress websites.</p>
<p style={{"margin": "0", "fontSize": "17px", "color": "#475569"}}>I work with startups, growing businesses and established companies — handling the complete development lifecycle, from a SaaS MVP to a custom Chrome Extension or an AI integration, with clean, maintainable code and clear, regular communication.</p>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(150px, 1fr))", "gap": "12px", "marginTop": "8px"}}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "16px 18px"}}><div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "24px", "fontWeight": "600"}}>6,000+</div><div style={{"fontSize": "13px", "color": "#475569"}}>hours on Upwork</div></div>
<div style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "16px 18px"}}><div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "24px", "fontWeight": "600"}}>100%</div><div style={{"fontSize": "13px", "color": "#475569"}}>Job Success Score</div></div>
<div style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "16px 18px"}}><div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "24px", "fontWeight": "600"}}>Top Rated+</div><div style={{"fontSize": "13px", "color": "#475569"}}>on Upwork</div></div>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px", "marginTop": "8px"}}>
<a href="#work" className="btn" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "52px", "padding": "0 24px", "background": "#0A0E1A", "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>See my work</a>
<a href="#contact" className="btn" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "52px", "padding": "0 24px", "border": "1px solid #CBD3E6", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>Get in touch</a>
</div>
</div>
<a href="https://www.youtube.com/watch?v=nhr2d5YIcgA" className="reveal vid" aria-label="Play my video introduction on YouTube" style={{"flex": "1 1 100%", "display": "block", "position": "relative", "minHeight": "300px", "borderRadius": "28px", "overflow": "hidden", "background": "#0A0E1A", "textDecoration": "none", "color": "#FFFFFF", "boxShadow": "0 50px 100px -50px rgba(15,23,42,.6)"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "backgroundImage": "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", "backgroundSize": "48px 48px"}}></div>
<div aria-hidden="true" className="orbit" style={{"position": "absolute", "right": "-120px", "top": "-160px", "width": "520px", "height": "520px", "borderRadius": "50%", "border": "1px dashed #2A3552"}}></div>
<div aria-hidden="true" style={{"position": "absolute", "right": "8%", "top": "50%", "transform": "translateY(-50%)", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "220px", "fontWeight": "700", "letterSpacing": "-0.06em", "color": "rgba(154,171,255,.08)", "lineHeight": "1"}}>SC</div>
<div style={{"position": "relative", "boxSizing": "border-box", "minHeight": "300px", "padding": "clamp(28px, 4vw, 56px)", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "32px"}}>
<span className="pulse play" style={{"flex": "none", "width": "104px", "height": "104px", "borderRadius": "50%", "background": "#E11D48", "display": "grid", "placeItems": "center", "boxShadow": "0 20px 50px -10px rgba(225,29,72,.7)"}}><svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M8 5.5v13l11-6.5z"></path></svg></span>
<div style={{"flex": "1 1 380px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
<span style={{"alignSelf": "flex-start", "fontSize": "12px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": "#FFFFFF", "background": "#E11D48", "padding": "6px 12px", "borderRadius": "999px"}}>Video introduction</span>
<strong style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(28px, 3.4vw, 44px)", "lineHeight": "1.1", "fontWeight": "600", "letterSpacing": "-0.02em"}}>Meet Simal — hear it from me.</strong>
<span style={{"fontSize": "17px", "color": "#C9D0E0", "maxWidth": "520px"}}>Who I am, how I work and what I can build for you, in my own words.</span>
<span style={{"display": "inline-flex", "alignItems": "center", "gap": "8px", "fontSize": "14px", "fontWeight": "600"}}>Watch on YouTube <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9"></path></svg></span>
</div>
</div>
</a>
</section>

<section id="services" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "112px 32px 96px"}}>
<div className="reveal" style={{"display": "flex", "flexWrap": "wrap", "gap": "24px", "justifyContent": "space-between", "alignItems": "flex-end", "marginBottom": "56px"}}>
<div style={{"maxWidth": "640px"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>Services</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 4vw, 48px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>The complete development lifecycle, under one roof.</h2>
</div>
<p style={{"margin": "0", "maxWidth": "400px", "color": "#475569", "fontSize": "17px"}}>From a complete SaaS product to a custom Chrome Extension, AI integration or WordPress website.</p>
</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(330px, 1fr))", "gap": "20px"}}>
{(services).map((s, __i) => (<Fragment key={__i}>
<article className="lift reveal glow" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "20px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
<span className="ic" style={{"width": "52px", "height": "52px", "borderRadius": "14px", "background": "#EEF1FF", "display": "grid", "placeItems": "center"}}>
<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon}></path></svg></span>
<span style={{"fontFamily": "'JetBrains Mono', monospace", "fontSize": "13px", "color": "#64748B"}}>{s.num}</span>
</div>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "22px", "fontWeight": "600", "letterSpacing": "-0.01em"}}>{s.title}</h3>
<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "9px", "color": "#334155", "fontSize": "15px"}}>
{(s.items).map((it, __i) => (<Fragment key={__i}><li style={{"display": "flex", "gap": "10px", "lineHeight": "1.45"}}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "3px"}}><path d="M5 12l5 5L20 7"></path></svg>{it}</li></Fragment>))}
</ul>
</article>
</Fragment>))}
</div>
</section>

<section id="integrations" className="spot" style={{"position": "relative", "overflow": "hidden", "background": "#0A0E1A", "color": "#E6E9F2"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "backgroundImage": "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", "backgroundSize": "56px 56px"}}></div>
<div aria-hidden="true" className="par par2" style={{"position": "absolute", "left": "-120px", "top": "80px", "width": "520px", "height": "520px", "pointerEvents": "none"}}><div className="aur" style={{"width": "100%", "height": "100%", "borderRadius": "50%", "background": "radial-gradient(circle, rgba(52,81,230,.32), transparent 65%)"}}></div></div>
<div style={{"position": "relative", "maxWidth": "1200px", "margin": "0 auto", "padding": "112px 32px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center", "marginBottom": "64px"}}>
<div className="reveal" style={{"flex": "1 1 460px", "minWidth": "0"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": "#9AABFF"}}>Integrations &amp; real-time features</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 4vw, 50px)", "lineHeight": "1.08", "letterSpacing": "-0.025em", "fontWeight": "600", "color": "#FFFFFF"}}>The hard parts, handled: <span className="grad">payments, login, real-time and AI.</span></h2>
<p style={{"margin": "24px 0 0", "fontSize": "18px", "color": "#A9B2C7", "maxWidth": "560px"}}>Across 50+ completed projects I've integrated payment gateways, single sign-on, live socket connections, AI APIs, chatbots and messaging into real products — tested, secure and ready for production.</p>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "28px 40px", "marginTop": "36px"}}>
<div><div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "40px", "fontWeight": "600", "color": "#FFFFFF", "lineHeight": "1"}}>50+</div><div style={{"fontSize": "14px", "color": "#8C96AD", "marginTop": "6px"}}>Projects completed</div></div>
<div><div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "40px", "fontWeight": "600", "color": "#FFFFFF", "lineHeight": "1"}}>6</div><div style={{"fontSize": "14px", "color": "#8C96AD", "marginTop": "6px"}}>Core integration areas</div></div>
<div><div style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "40px", "fontWeight": "600", "color": "#FFFFFF", "lineHeight": "1"}}>100%</div><div style={{"fontSize": "14px", "color": "#8C96AD", "marginTop": "6px"}}>Job Success on Upwork</div></div>
</div>
</div>
<div className="reveal" aria-hidden="true" style={{"flex": "1 1 400px", "minWidth": "0", "display": "flex", "justifyContent": "center"}}>
<div style={{"position": "relative", "width": "min(100%, 440px)", "aspectRatio": "1 / 1"}}>
<div className="orbit" style={{"position": "absolute", "inset": "11%", "borderRadius": "50%", "border": "1px dashed #2E3A5C"}}></div>
<div style={{"position": "absolute", "inset": "27%", "borderRadius": "50%", "border": "1px solid #1E2740"}}></div>
<svg viewBox="0 0 440 440" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%"}}><g stroke="#4A5BB8" strokeWidth="1.5" fill="none">
<line className="flowline" x1="220" y1="220" x2="220" y2="50"></line><line className="flowline" x1="220" y1="220" x2="367" y2="135"></line><line className="flowline" x1="220" y1="220" x2="367" y2="305"></line><line className="flowline" x1="220" y1="220" x2="220" y2="390"></line><line className="flowline" x1="220" y1="220" x2="73" y2="305"></line><line className="flowline" x1="220" y1="220" x2="73" y2="135"></line></g></svg>
<div className="tilt" style={{"position": "absolute", "left": "50%", "top": "50%", "width": "30%", "aspectRatio": "1 / 1", "margin": "-15% 0 0 -15%", "borderRadius": "50%", "background": `linear-gradient(150deg, ${accent}, #7C3AED)`, "boxShadow": "0 0 0 10px rgba(52,81,230,.15), 0 30px 60px -20px rgba(52,81,230,.8)", "display": "grid", "placeItems": "center", "textAlign": "center", "color": "#FFFFFF", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "15px", "lineHeight": "1.2"}}>Your<br />product</div>
{(hub).map((h, __i) => (<Fragment key={__i}>
<div style={{"position": "absolute", "left": h.x, "top": h.y, "transform": "translate(-50%, -50%)"}}><div className="float" style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "8px 14px 8px 8px", "borderRadius": "999px", "background": "#111729", "border": "1px solid #2E3A5C", "boxShadow": "0 16px 30px -14px rgba(0,0,0,.8)", "whiteSpace": "nowrap", "fontSize": "13px", "fontWeight": "600", "color": "#FFFFFF", "animationDelay": h.delay}}><span style={{"width": "26px", "height": "26px", "borderRadius": "50%", "background": h.bg, "display": "grid", "placeItems": "center"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={h.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={h.icon}></path></svg></span>{h.label}</div></div>
</Fragment>))}
</div>
</div>
</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", "gap": "20px"}}>
{(integrations).map((g, __i) => (<Fragment key={__i}>
<div className="reveal" style={{"display": "flex"}}>
<article className="dk glow tilt" style={{"position": "relative", "flex": "1", "boxSizing": "border-box", "background": "#111729", "border": "1px solid #222B42", "borderRadius": "22px", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "16px", "overflow": "hidden"}}>
<div aria-hidden="true" style={{"position": "absolute", "left": "0", "right": "0", "top": "0", "height": "3px", "background": `linear-gradient(90deg, ${g.color}, transparent)`}}></div>
<div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
<span style={{"width": "52px", "height": "52px", "borderRadius": "14px", "background": g.bg, "display": "grid", "placeItems": "center"}}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={g.color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={g.icon}></path></svg></span>
<span style={{"fontFamily": "'JetBrains Mono', monospace", "fontSize": "13px", "color": "#6E7891"}}>{g.num}</span>
</div>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "22px", "fontWeight": "600", "color": "#FFFFFF", "letterSpacing": "-0.01em"}}>{g.title}</h3>
<p style={{"margin": "0", "fontSize": "15px", "color": "#A9B2C7", "lineHeight": "1.6"}}>{g.desc}</p>
<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "8px", "color": "#D7DCEA", "fontSize": "14px"}}>
{(g.items).map((it, __i) => (<Fragment key={__i}><li style={{"display": "flex", "gap": "10px", "lineHeight": "1.45"}}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2DD4AA" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>{it}</li></Fragment>))}
</ul>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "auto", "paddingTop": "6px"}}>
{(g.chips).map((ch, __i) => (<Fragment key={__i}><span style={{"fontFamily": "'JetBrains Mono', monospace", "fontSize": "12px", "padding": "5px 10px", "borderRadius": "8px", "background": "#1A2238", "border": "1px solid #2E3A5C", "color": "#C7D0FF"}}>{ch}</span></Fragment>))}
</div>
<div className="shine" aria-hidden="true"></div>
</article>
</div>
</Fragment>))}
</div>
</div>
</section>

<section id="stack" style={{"background": "#FFFFFF", "borderTop": "1px solid #E3E7F0", "borderBottom": "1px solid #E3E7F0"}}>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "96px 32px", "display": "flex", "flexWrap": "wrap", "gap": "48px"}}>
<div className="reveal" style={{"flex": "1 1 340px"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>Tech stack</p>
<h2 style={{"margin": "0 0 16px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 4vw, 48px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>Tools I ship with.</h2>
<p style={{"margin": "0 0 28px", "color": "#475569", "fontSize": "17px"}}>Pick an area to see the technologies I use there.</p>
<div role="tablist" aria-label="Technology areas" style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
{(stack).map((c, __i) => (<Fragment key={__i}>
<button type="button" role="tab" aria-selected={c.selected} className="tab" onClick={c.pick} style={{"minHeight": "44px", "padding": "0 18px", "borderRadius": "999px", "font": "500 15px Inter, sans-serif", "border": `1px solid ${c.border}`, "background": c.bg, "color": c.fg}}>{c.label}</button>
</Fragment>))}
</div>
</div>
<div className="reveal" role="tabpanel" aria-label={active.label} style={{"flex": "1 1 520px", "minWidth": "0", "background": "#0A0E1A", "borderRadius": "24px", "padding": "36px", "color": "#E6E9F2", "minHeight": "320px", "boxSizing": "border-box"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "baseline", "gap": "16px", "marginBottom": "28px"}}>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "28px", "fontWeight": "600"}}>{active.label}</h3>
<span style={{"fontFamily": "'JetBrains Mono', monospace", "fontSize": "14px", "color": "#9AABFF"}}>{active.count}</span>
</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(150px, 1fr))", "gap": "12px"}}>
{(active.tools).map((t, __i) => (<Fragment key={__i}>
<div className="in" style={{"display": "flex", "alignItems": "center", "gap": "10px", "padding": "16px", "border": "1px solid #263049", "borderRadius": "14px", "background": "#111729", "fontWeight": "500", "fontSize": "15px", "animationDelay": t.delay}}>
<span style={{"width": "8px", "height": "8px", "borderRadius": "50%", "background": "#2DD4AA", "flex": "none"}}></span>{t.name}</div>
</Fragment>))}
</div>
</div>
</div>
</section>

<section id="work" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "112px 32px 96px"}}>
<div className="reveal" style={{"marginBottom": "48px", "maxWidth": "680px"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>Featured projects</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 4vw, 48px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>Real products, built end to end.</h2>
</div>
<div role="tablist" aria-label="Featured projects" className="reveal" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(240px, 1fr))", "gap": "12px", "marginBottom": "24px"}}>
{(projTabs).map((t, __i) => (<Fragment key={__i}>
<button type="button" role="tab" aria-selected={t.selected} className="tab lift" onClick={t.pick} style={{"textAlign": "left", "display": "flex", "alignItems": "center", "gap": "14px", "padding": "16px 18px", "borderRadius": "18px", "border": `1px solid ${t.border}`, "background": t.bg, "color": t.fg, "cursor": "pointer", "fontFamily": "Inter, sans-serif", "boxShadow": t.shadow}}>
<span style={{"flex": "none", "width": "44px", "height": "44px", "borderRadius": "12px", "background": t.dotBg, "display": "grid", "placeItems": "center"}}><span style={{"width": "12px", "height": "12px", "borderRadius": "50%", "background": t.dot}}></span></span>
<span style={{"display": "flex", "flexDirection": "column", "lineHeight": "1.3"}}><strong style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "17px", "fontWeight": "600"}}>{t.name}</strong><span style={{"fontSize": "13px", "color": t.sub}}>{t.kind}</span></span>
</button>
</Fragment>))}
</div>
{showAi && (<>
<article id="p-ainexus" className="in" style={{"scrollMarginTop": "96px", "background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "28px", "padding": "clamp(20px, 3vw, 32px)", "display": "flex", "flexWrap": "wrap", "gap": "40px", "alignItems": "center", "boxShadow": "0 40px 80px -48px rgba(15,23,42,.35)", "marginBottom": "56px"}}>
<div style={{"flex": "1 1 560px", "minWidth": "0"}}>
<div style={{"background": "#0A0E1A", "borderRadius": "18px", "padding": "10px", "boxShadow": "0 30px 60px -30px rgba(15,23,42,.55)"}}>
<div style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "4px 8px 12px"}}>
<span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#FF6B6B"}}></span><span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#FFC24B"}}></span><span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#2DD4AA"}}></span>
<span style={{"flex": "1", "marginLeft": "10px", "padding": "5px 12px", "borderRadius": "8px", "background": "#1A2238", "fontFamily": "'JetBrains Mono', monospace", "fontSize": "12px", "color": "#A9B2C7", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>ainexus.isca.org.sg</span>
</div>
<div className="shot" style={{"position": "relative", "aspectRatio": "4 / 3", "borderRadius": "10px", "overflow": "hidden", "background": "#FFFFFF"}}>
{(shots).map((sh, __i) => (<Fragment key={__i}>
<img src={sh.src} alt={sh.alt} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "top center", "opacity": sh.opacity, "transition": "opacity .6s ease, transform .8s cubic-bezier(.2,.7,.2,1)"}} />
</Fragment>))}
</div>
</div>
<div role="tablist" aria-label="Screens" style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "16px", "justifyContent": "center"}}>
{(shots).map((sh, __i) => (<Fragment key={__i}>
<button type="button" role="tab" aria-selected={sh.selected} className="tab" onClick={sh.pick} style={{"minHeight": "44px", "padding": "0 16px", "borderRadius": "999px", "font": "500 14px Inter, sans-serif", "border": `1px solid ${sh.border}`, "background": sh.bg, "color": sh.fg}}>{sh.label}</button>
</Fragment>))}
</div>
</div>
<div style={{"flex": "1 1 380px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#3451E6", "background": "#EEF1FF", "padding": "4px 10px", "borderRadius": "6px"}}>Enterprise · AI</span>
<span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#0B7A5E", "background": "#E3F9F2", "padding": "4px 10px", "borderRadius": "6px"}}><span className="pulse" style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#0B8A6A"}}></span>Live</span>
</div>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(26px, 2.6vw, 34px)", "lineHeight": "1.15", "letterSpacing": "-0.02em", "fontWeight": "600"}}>AI Fluency – AI-Powered Enterprise Platform</h3>
<p style={{"margin": "0", "fontSize": "16.5px", "color": "#475569"}}>An enterprise AI platform built for AI-powered learning, assessments, resources and automation.</p>
<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px", "color": "#334155"}}>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Developed the application with React.js and Node.js</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Implemented Salesforce SSO authentication</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Integrated AI / LLM workflows</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Built the APIs and business logic</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Supported production deployment and performance optimisation</li>
</ul>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>React</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>Node.js</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>JavaScript</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>OpenAI API</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>AI Chatbot</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>Salesforce SSO</span>
</div>
<a href="https://ainexus.isca.org.sg/" className="btn" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "background": "#0A0E1A", "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>Visit live site
<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>
</div>
</article>
</>)}
{showPf && (<>
<article id="p-plusfive" className="in" style={{"scrollMarginTop": "96px", "background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "28px", "padding": "clamp(20px, 3vw, 40px)", "display": "flex", "flexWrap": "wrap-reverse", "gap": "40px", "alignItems": "center", "boxShadow": "0 40px 80px -48px rgba(15,23,42,.35)", "marginBottom": "56px"}}>
<div style={{"flex": "1 1 380px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#3451E6", "background": "#EEF1FF", "padding": "4px 10px", "borderRadius": "6px"}}>SaaS · Booking</span>
<span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#334155", "background": "#F1F5F9", "padding": "4px 10px", "borderRadius": "6px"}}>Role: Senior Full Stack Developer</span>
<span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#0B7A5E", "background": "#E3F9F2", "padding": "4px 10px", "borderRadius": "6px"}}><span className="pulse" style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#0B8A6A"}}></span>Live</span>
</div>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(26px, 2.6vw, 34px)", "lineHeight": "1.15", "letterSpacing": "-0.02em", "fontWeight": "600"}}>Plusfive – Multi-Business Appointment Booking &amp; Management SaaS</h3>
<p style={{"margin": "0", "fontSize": "16.5px", "color": "#475569"}}>A multi-business SaaS platform that lets salons, barbers, spas, beauty businesses, fitness studios, personal trainers and other service businesses manage their operations and customer appointments from one platform.</p>
<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px", "color": "#334155"}}>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Full-stack development of the platform</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Responsive dashboards and analytics</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Appointment booking workflows</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Customer, business and service management</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Subscription and payment functionality</li>
</ul>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>Node.js</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>TypeScript</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>React</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>AWS CodeDeploy</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>Full-Stack Development</span>
</div>
<a href="https://plusfive.io/" className="btn" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "background": "#0A0E1A", "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>Visit live site
<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>
</div>
<div style={{"flex": "1 1 560px", "minWidth": "0"}}>
<div style={{"background": "#0A0E1A", "borderRadius": "18px", "padding": "10px", "boxShadow": "0 30px 60px -30px rgba(15,23,42,.55)"}}>
<div style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "4px 8px 12px"}}>
<span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#FF6B6B"}}></span><span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#FFC24B"}}></span><span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#2DD4AA"}}></span>
<span style={{"flex": "1", "marginLeft": "10px", "padding": "5px 12px", "borderRadius": "8px", "background": "#1A2238", "fontFamily": "'JetBrains Mono', monospace", "fontSize": "12px", "color": "#A9B2C7", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>Plusfive · {pLabel}</span>
</div>
<div className="shot" style={{"position": "relative", "aspectRatio": "16 / 10", "borderRadius": "10px", "overflow": "hidden", "background": "#000000"}}>
{(pshots).map((sh, __i) => (<Fragment key={__i}>
<img src={sh.src} alt={sh.alt} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "contain", "opacity": sh.opacity, "transition": "opacity .6s ease, transform .8s cubic-bezier(.2,.7,.2,1)"}} />
</Fragment>))}
</div>
</div>
<div role="tablist" aria-label="Plusfive screens" style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "16px", "justifyContent": "center"}}>
{(pshots).map((sh, __i) => (<Fragment key={__i}>
<button type="button" role="tab" aria-selected={sh.selected} className="tab" onClick={sh.pick} style={{"minHeight": "44px", "padding": "0 16px", "borderRadius": "999px", "font": "500 14px Inter, sans-serif", "border": `1px solid ${sh.border}`, "background": sh.bg, "color": sh.fg}}>{sh.label}</button>
</Fragment>))}
</div>
</div>
</article>
</>)}
{showIm && (<>
<article id="p-inteco" className="in" style={{"scrollMarginTop": "96px", "background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "28px", "padding": "clamp(20px, 3vw, 32px)", "display": "flex", "flexWrap": "wrap", "gap": "40px", "alignItems": "center", "boxShadow": "0 40px 80px -48px rgba(15,23,42,.35)", "marginBottom": "56px"}}>
<div style={{"flex": "1 1 560px", "minWidth": "0"}}>
<div style={{"background": "#0A0E1A", "borderRadius": "18px", "padding": "10px", "boxShadow": "0 30px 60px -30px rgba(15,23,42,.55)"}}>
<div style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "4px 8px 12px"}}>
<span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#FF6B6B"}}></span><span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#FFC24B"}}></span><span style={{"width": "10px", "height": "10px", "borderRadius": "50%", "background": "#2DD4AA"}}></span>
<span style={{"flex": "1", "marginLeft": "10px", "padding": "5px 12px", "borderRadius": "8px", "background": "#1A2238", "fontFamily": "'JetBrains Mono', monospace", "fontSize": "12px", "color": "#A9B2C7", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>intecomart.com · {iLabel}</span>
</div>
<div className="shot" style={{"position": "relative", "aspectRatio": "16 / 10", "borderRadius": "10px", "overflow": "hidden", "background": "#FFFFFF"}}>
{(ishots).map((sh, __i) => (<Fragment key={__i}>
<img src={sh.src} alt={sh.alt} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "top center", "opacity": sh.opacity, "transition": "opacity .6s ease, transform .8s cubic-bezier(.2,.7,.2,1)"}} />
</Fragment>))}
</div>
</div>
<div role="tablist" aria-label="IntecoMart screens" style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "16px", "justifyContent": "center"}}>
{(ishots).map((sh, __i) => (<Fragment key={__i}>
<button type="button" role="tab" aria-selected={sh.selected} className="tab" onClick={sh.pick} style={{"minHeight": "44px", "padding": "0 16px", "borderRadius": "999px", "font": "500 14px Inter, sans-serif", "border": `1px solid ${sh.border}`, "background": sh.bg, "color": sh.fg}}>{sh.label}</button>
</Fragment>))}
</div>
</div>
<div style={{"flex": "1 1 380px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#B4500E", "background": "#FFF3E8", "padding": "4px 10px", "borderRadius": "6px"}}>B2B · E-commerce</span>
<span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#0B7A5E", "background": "#E3F9F2", "padding": "4px 10px", "borderRadius": "6px"}}><span className="pulse" style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#0B8A6A"}}></span>Live</span>
</div>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(26px, 2.6vw, 34px)", "lineHeight": "1.15", "letterSpacing": "-0.02em", "fontWeight": "600"}}>IntecoMart – B2B Industrial E-commerce &amp; Product Marketplace</h3>
<p style={{"margin": "0", "fontSize": "16.5px", "color": "#475569"}}>A B2B industrial e-commerce platform that showcases and sells industrial tools, pneumatic equipment, hydraulic products, valves, accessories, hoses, garage equipment and more.</p>
<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px", "color": "#334155"}}>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Developed the e-commerce platform</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Built a structured product catalogue across many industrial categories</li>
<li style={{"display": "flex", "gap": "10px"}}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "2px"}}><path d="M5 12l5 5L20 7"></path></svg>Created a responsive shopping experience for businesses and customers</li>
</ul>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
<span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>React</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>Node.js</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>JavaScript</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>PostgreSQL</span><span style={{"padding": "6px 12px", "border": "1px solid #D5DBE7", "borderRadius": "999px", "fontSize": "13px", "fontWeight": "500"}}>API Integration</span>
</div>
<a href="https://intecomart.com/" className="btn" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "background": "#0A0E1A", "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>Visit live site
<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>
</div>
</article>
</>)}
<div className="reveal" style={{"margin": "96px 0 40px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "16px 32px"}}>
<div style={{"maxWidth": "680px"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>More featured work</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(28px, 3.4vw, 40px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>Platforms people use every day.</h2>
</div>
<p style={{"margin": "0", "maxWidth": "420px", "color": "#475569", "fontSize": "16px"}}>More products from 50+ completed projects — responsive on desktop, tablet and mobile.</p>
</div>
<div className="mgrid" style={{"marginBottom": "96px"}}>
{(moreProjects).map((mp, __i) => (<Fragment key={__i}>
<div className={`reveal ${mp.cls}`} style={{"display": "flex"}}>
<article className="lift glow" style={{"flex": "1", "boxSizing": "border-box", "background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "24px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
<div className="shot" style={{"position": "relative", "overflow": "hidden", "background": "#F3F0EA", "aspectRatio": "4 / 3", "borderBottom": "1px solid #E3E7F0"}}>
<img src={mp.img} alt={mp.alt} style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block", "transition": "transform .8s cubic-bezier(.2,.7,.2,1)"}} />
<div style={{"position": "absolute", "left": "0", "right": "0", "bottom": "14px", "display": "flex", "justifyContent": "center", "gap": "6px"}}>
{(mp.dots).map((dt, __i) => (<Fragment key={__i}><button type="button" aria-label={dt.label} aria-pressed={dt.selected} onClick={dt.pick} style={{"width": "24px", "height": "24px", "padding": "0", "border": "0", "background": "transparent", "cursor": "pointer", "display": "grid", "placeItems": "center"}}><span style={{"display": "block", "width": dt.w, "height": "8px", "borderRadius": "999px", "background": dt.bg, "transition": "width .3s, background-color .3s"}}></span></button></Fragment>))}
</div>
</div>
<div style={{"padding": "30px 30px 32px", "display": "flex", "flexDirection": "column", "gap": "16px", "flex": "1"}}>
<span style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "8px", "padding": "5px 12px", "borderRadius": "999px", "background": "#F1F4FA", "border": "1px solid #E3E7F0", "fontSize": "12px", "fontWeight": "600", "color": "#334155"}}><span style={{"width": "8px", "height": "8px", "borderRadius": "50%", "background": mp.dot}}></span>{mp.tag}</span>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "23px", "lineHeight": "1.25", "fontWeight": "600", "letterSpacing": "-0.015em"}}>{mp.title}</h3>
<p style={{"margin": "0", "color": "#475569", "fontSize": "16px"}}>{mp.desc}</p>
<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "8px", "color": "#334155", "fontSize": "15px"}}>
{(mp.items).map((it, __i) => (<Fragment key={__i}><li style={{"display": "flex", "gap": "10px", "lineHeight": "1.45"}}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{"flex": "none", "marginTop": "3px"}}><path d="M5 12l5 5L20 7"></path></svg>{it}</li></Fragment>))}
</ul>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": ".06em", "textTransform": "uppercase", "color": "#64748B"}}>{mp.chipLabel}</span>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
{(mp.chips).map((ch, __i) => (<Fragment key={__i}><span style={{"fontSize": "13px", "fontWeight": "500", "padding": "6px 12px", "borderRadius": "999px", "background": "#F1F4FA", "border": "1px solid #E3E7F0", "color": "#334155"}}>{ch}</span></Fragment>))}
</div>
</div>
{mp.hasUrl && (<>
<a href={mp.url} className="btn mag" style={{"marginTop": "auto", "alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "50px", "padding": "0 24px", "background": "#0A0E1A", "color": "#FFFFFF", "borderRadius": "999px", "fontWeight": "600", "textDecoration": "none"}}>Visit {mp.site}
<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>
</>)}
</div>
</article>
</div>
</Fragment>))}
</div>
<div className="reveal" style={{"marginBottom": "40px", "maxWidth": "680px"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>More experience</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(28px, 3.4vw, 40px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>Other products I've helped build.</h2>
</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", "gap": "20px"}}>
{(projects).map((p, __i) => (<Fragment key={__i}>
<article className="lift reveal glow" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "20px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
<div style={{"height": "120px", "background": p.tint, "display": "flex", "alignItems": "center", "justifyContent": "space-between", "padding": "0 28px"}}>
<svg className="ic" aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={p.ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={p.icon}></path></svg>
<span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "28px", "fontWeight": "600", "color": p.ink}}>{p.num}</span>
</div>
<div style={{"padding": "26px 28px 30px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
<span style={{"alignSelf": "flex-start", "fontSize": "12px", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "#3451E6", "background": "#EEF1FF", "padding": "4px 10px", "borderRadius": "6px"}}>{p.tag}</span>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "21px", "lineHeight": "1.3", "fontWeight": "600"}}>{p.title}</h3>
<p style={{"margin": "0", "fontSize": "15px", "color": "#475569"}}>{p.note}</p>
</div>
</article>
</Fragment>))}
</div>
</section>

<section id="process" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 32px 96px"}}>
<div className="reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "28px", "padding": "clamp(32px, 5vw, 56px)"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>How we'll work</p>
<h2 style={{"margin": "0 0 40px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(28px, 3.4vw, 40px)", "lineHeight": "1.15", "letterSpacing": "-0.02em", "fontWeight": "600"}}>Plan, develop, deliver, and keep it running.</h2>
<ol style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "28px"}}>
{(steps).map((st, __i) => (<Fragment key={__i}>
<li style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
<span style={{"width": "48px", "height": "48px", "borderRadius": "50%", "background": st.bg, "color": st.fg, "display": "grid", "placeItems": "center", "fontFamily": "'JetBrains Mono', monospace", "fontSize": "14px", "fontWeight": "500"}}>{st.num}</span>
<strong style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "20px", "fontWeight": "600", "marginTop": "6px"}}>{st.title}</strong>
<span style={{"fontSize": "15px", "color": "#475569"}}>{st.text}</span>
</li>
</Fragment>))}
</ol>
</div>
</section>

<section style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 32px 112px", "display": "flex", "flexWrap": "wrap", "gap": "48px"}}>
<div className="reveal" style={{"flex": "1 1 360px"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>Why work with me</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 4vw, 48px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>Built for long-term reliability, not just launch day.</h2>
</div>
<ul style={{"flex": "1 1 520px", "margin": "0", "padding": "0", "listStyle": "none", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(240px, 1fr))", "gap": "12px"}}>
{(reasons).map((r, __i) => (<Fragment key={__i}>
<li className="reveal lift" style={{"display": "flex", "gap": "12px", "alignItems": "flex-start", "padding": "18px 20px", "background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "14px", "fontSize": "15.5px", "fontWeight": "500", "lineHeight": "1.45"}}>
<span style={{"flex": "none", "width": "26px", "height": "26px", "borderRadius": "50%", "background": "#E3F9F2", "display": "grid", "placeItems": "center"}}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B8A6A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7"></path></svg></span>{r}</li>
</Fragment>))}
</ul>
</section>

<section id="faq" style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "0 32px 112px", "display": "flex", "flexWrap": "wrap", "gap": "48px"}}>
<div className="reveal" style={{"flex": "1 1 320px"}}>
<p style={{"margin": "0 0 12px", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": accent}}>FAQ</p>
<h2 style={{"margin": "0 0 16px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 4vw, 48px)", "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "600"}}>Questions clients often ask.</h2>
<p style={{"margin": "0", "color": "#475569", "fontSize": "17px"}}>Something else on your mind? <a href="#contact" style={{"color": "#3451E6", "fontWeight": "600"}}>Ask me directly</a>.</p>
</div>
<div style={{"flex": "1 1 560px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
<details className="faq reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "0 22px"}}>
<summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "64px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "18px", "fontWeight": "600"}}><span>What kind of projects do you take on?</span><span className="chev" aria-hidden="true" style={{"flex": "none", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#EEF1FF", "color": "#3451E6", "display": "grid", "placeItems": "center", "fontSize": "20px", "lineHeight": "1"}}>+</span></summary>
<p style={{"margin": "0 0 20px", "fontSize": "16px", "color": "#475569", "maxWidth": "760px"}}>SaaS platforms and MVPs, React and Next.js web applications, Node.js backends, Chrome Extensions, WordPress and WooCommerce websites, and AI integrations — for startups, growing businesses and established companies.</p>
</details>
<details className="faq reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "0 22px"}}>
<summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "64px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "18px", "fontWeight": "600"}}><span>Can you integrate payments, SSO, sockets or AI chatbots?</span><span className="chev" aria-hidden="true" style={{"flex": "none", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#EEF1FF", "color": "#3451E6", "display": "grid", "placeItems": "center", "fontSize": "20px", "lineHeight": "1"}}>+</span></summary>
<p style={{"margin": "0 0 20px", "fontSize": "16px", "color": "#475569", "maxWidth": "760px"}}>Yes — across 50+ completed projects I've built payment gateway integrations (Stripe, PayPal, subscriptions and webhooks), single sign-on and secure login, real-time features with Socket.IO and WebSockets, OpenAI-powered features and AI chatbots, and in-app messaging and notifications.</p>
</details>
<details className="faq reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "0 22px"}}>
<summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "64px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "18px", "fontWeight": "600"}}><span>Can you build a SaaS MVP from scratch?</span><span className="chev" aria-hidden="true" style={{"flex": "none", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#EEF1FF", "color": "#3451E6", "display": "grid", "placeItems": "center", "fontSize": "20px", "lineHeight": "1"}}>+</span></summary>
<p style={{"margin": "0 0 20px", "fontSize": "16px", "color": "#475569", "maxWidth": "760px"}}>Yes. I take SaaS products from concept to launch, including multi-tenant architecture, role-based access control, subscription billing with Stripe or PayPal, and scalable backend and database design.</p>
</details>
<details className="faq reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "0 22px"}}>
<summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "64px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "18px", "fontWeight": "600"}}><span>Do you build Chrome Extensions with Manifest V3?</span><span className="chev" aria-hidden="true" style={{"flex": "none", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#EEF1FF", "color": "#3451E6", "display": "grid", "placeItems": "center", "fontSize": "20px", "lineHeight": "1"}}>+</span></summary>
<p style={{"margin": "0 0 20px", "fontSize": "16px", "color": "#475569", "maxWidth": "760px"}}>Yes. I build custom Chrome Extensions on Manifest V3 with background service workers, content scripts, Chrome APIs, browser automation and extension-to-backend API integration.</p>
</details>
<details className="faq reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "0 22px"}}>
<summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "64px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "18px", "fontWeight": "600"}}><span>Can you add AI features to my existing product?</span><span className="chev" aria-hidden="true" style={{"flex": "none", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#EEF1FF", "color": "#3451E6", "display": "grid", "placeItems": "center", "fontSize": "20px", "lineHeight": "1"}}>+</span></summary>
<p style={{"margin": "0 0 20px", "fontSize": "16px", "color": "#475569", "maxWidth": "760px"}}>Yes. I integrate the OpenAI API and other LLMs to build AI assistants, chatbots, AI agents and workflow automation, including Flowise and third-party AI tools.</p>
</details>
<details className="faq reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "0 22px"}}>
<summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "64px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "18px", "fontWeight": "600"}}><span>Which technologies do you work with?</span><span className="chev" aria-hidden="true" style={{"flex": "none", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#EEF1FF", "color": "#3451E6", "display": "grid", "placeItems": "center", "fontSize": "20px", "lineHeight": "1"}}>+</span></summary>
<p style={{"margin": "0 0 20px", "fontSize": "16px", "color": "#475569", "maxWidth": "760px"}}>React, Next.js, TypeScript, Node.js, Express, NestJS, Python, PHP and Laravel, with PostgreSQL, MongoDB, MySQL and Redis, deployed on AWS, Docker, Vercel and Firebase.</p>
</details>
<details className="faq reveal" style={{"background": "#FFFFFF", "border": "1px solid #E3E7F0", "borderRadius": "16px", "padding": "0 22px"}}>
<summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "minHeight": "64px", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "18px", "fontWeight": "600"}}><span>How do we get started?</span><span className="chev" aria-hidden="true" style={{"flex": "none", "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#EEF1FF", "color": "#3451E6", "display": "grid", "placeItems": "center", "fontSize": "20px", "lineHeight": "1"}}>+</span></summary>
<p style={{"margin": "0 0 20px", "fontSize": "16px", "color": "#475569", "maxWidth": "760px"}}>Send your project requirements through the form below, WhatsApp or email. We'll discuss your goals, technical approach, timeline and budget.</p>
</details>
</div>
</section>

<section id="contact" style={{"background": "#0A0E1A", "color": "#E6E9F2", "position": "relative", "overflow": "hidden"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "backgroundImage": "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", "backgroundSize": "56px 56px"}}></div>
<div style={{"position": "relative", "maxWidth": "1200px", "margin": "0 auto", "padding": "112px 32px", "display": "flex", "flexWrap": "wrap", "gap": "48px"}}>
<div className="reveal" style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
<p style={{"margin": "0", "fontSize": "14px", "fontWeight": "600", "letterSpacing": ".08em", "textTransform": "uppercase", "color": "#9AABFF"}}>Let's build something great</p>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(34px, 4.4vw, 54px)", "lineHeight": "1.06", "letterSpacing": "-0.03em", "fontWeight": "600", "color": "#FFFFFF"}}>Have a SaaS, React, Chrome Extension or AI project in mind?</h2>
<p style={{"margin": "0 0 8px", "fontSize": "18px", "color": "#A9B2C7"}}>Send me your project requirements. Let's discuss your goals, technical approach, timeline and budget.</p>

<div className="lift" style={{"display": "flex", "alignItems": "center", "gap": "16px", "padding": "18px 20px", "background": "#111729", "border": "1px solid #263049", "borderRadius": "18px"}}>
<span style={{"flex": "none", "width": "48px", "height": "48px", "borderRadius": "14px", "background": "#1D2647", "display": "grid", "placeItems": "center"}}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9AABFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18v12H3zM3 7l9 6 9-6"></path></svg></span>
<span style={{"flex": "1", "minWidth": "0", "display": "flex", "flexDirection": "column", "lineHeight": "1.3"}}><span style={{"fontSize": "13px", "color": "#8C96AD"}}>Email</span><a href="mailto:simalchaudhari20496@gmail.com" style={{"fontWeight": "600", "color": "#FFFFFF", "textDecoration": "none", "overflowWrap": "anywhere"}}>simalchaudhari20496@gmail.com</a></span>
<button type="button" className="btn" onClick={copyEmail} style={{"flex": "none", "minHeight": "44px", "padding": "0 16px", "borderRadius": "12px", "border": "1px solid #36405A", "background": "transparent", "color": "#FFFFFF", "font": "600 14px Inter, sans-serif", "cursor": "pointer"}}>{copyLabel}</button>
</div>

<a href={waLink} className="lift" style={{"display": "flex", "alignItems": "center", "gap": "16px", "padding": "18px 20px", "background": "#111729", "border": "1px solid #263049", "borderRadius": "18px", "textDecoration": "none"}}>
<span style={{"flex": "none", "width": "48px", "height": "48px", "borderRadius": "14px", "background": "#123A2B", "display": "grid", "placeItems": "center"}}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4ADE9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.7-4.7A8.6 8.6 0 1 1 8.1 19.6z"></path></svg></span>
<span style={{"flex": "1", "display": "flex", "flexDirection": "column", "lineHeight": "1.3"}}><span style={{"fontSize": "13px", "color": "#8C96AD"}}>WhatsApp</span><span style={{"fontWeight": "600", "color": "#FFFFFF"}}>+91 75672 19894</span></span>
<span style={{"flex": "none", "fontSize": "14px", "fontWeight": "600", "color": "#4ADE9B"}}>Chat now →</span>
</a>

<a href="https://www.upwork.com/" className="lift" style={{"display": "flex", "alignItems": "center", "gap": "16px", "padding": "18px 20px", "background": "#111729", "border": "1px solid #263049", "borderRadius": "18px", "textDecoration": "none"}}>
<span style={{"flex": "none", "width": "48px", "height": "48px", "borderRadius": "14px", "background": "#2A2410", "display": "grid", "placeItems": "center"}}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFC97A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"></path></svg></span>
<span style={{"flex": "1", "display": "flex", "flexDirection": "column", "lineHeight": "1.3"}}><span style={{"fontSize": "13px", "color": "#8C96AD"}}>Upwork</span><span style={{"fontWeight": "600", "color": "#FFFFFF"}}>Top Rated Plus · 100% JSS</span></span>
<span style={{"flex": "none", "fontSize": "14px", "fontWeight": "600", "color": "#FFC97A"}}>Hire me →</span>
</a>
</div>

<form className="reveal" aria-label="Project enquiry" style={{"flex": "1 1 460px", "minWidth": "0", "background": "#FFFFFF", "color": "#0F172A", "borderRadius": "24px", "padding": "clamp(28px, 4vw, 40px)", "display": "flex", "flexDirection": "column", "gap": "18px", "boxShadow": "0 40px 80px -40px rgba(0,0,0,.8)"}}>
<div>
<h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "26px", "fontWeight": "600"}}>Tell me about your project</h3>
<p style={{"margin": "6px 0 0", "fontSize": "15px", "color": "#475569"}}>Fill this in and send it on WhatsApp or by email — your message is ready to go.</p>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "14px"}}>
<label style={{"flex": "1 1 200px", "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "600"}}>Your name
<input className="field" type="text" value={name} onChange={onName} placeholder="Jane Smith" style={{"minHeight": "48px", "padding": "0 14px", "border": "1px solid #D5DBE7", "borderRadius": "12px", "font": "400 16px Inter, sans-serif", "color": "#0F172A", "background": "#F8FAFC"}} /></label>
<label style={{"flex": "1 1 200px", "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "600"}}>Project type
<select className="field" value={ptype} onChange={onType} style={{"minHeight": "48px", "padding": "0 12px", "border": "1px solid #D5DBE7", "borderRadius": "12px", "font": "400 16px Inter, sans-serif", "color": "#0F172A", "background": "#F8FAFC"}}>
<option>SaaS / MVP</option><option>Web application</option><option>Chrome Extension</option><option>AI integration</option><option>WordPress / WooCommerce</option><option>Something else</option>
</select></label>
</div>
<label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "600"}}>What do you need?
<textarea className="field" value={msg} onChange={onMsg} rows="5" placeholder="A few lines about your goals, timeline and budget…" style={{"padding": "12px 14px", "border": "1px solid #D5DBE7", "borderRadius": "12px", "font": "400 16px/1.5 Inter, sans-serif", "color": "#0F172A", "background": "#F8FAFC", "resize": "vertical"}}></textarea></label>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
<a href={waEnquiry} className="btn" style={{"flex": "1 1 200px", "display": "inline-flex", "justifyContent": "center", "alignItems": "center", "gap": "10px", "minHeight": "54px", "borderRadius": "999px", "background": "#0F7A40", "color": "#FFFFFF", "fontWeight": "600", "textDecoration": "none"}}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.7-4.7A8.6 8.6 0 1 1 8.1 19.6z"></path></svg>Send on WhatsApp</a>
<a href={mailEnquiry} className="btn" style={{"flex": "1 1 200px", "display": "inline-flex", "justifyContent": "center", "alignItems": "center", "gap": "10px", "minHeight": "54px", "borderRadius": "999px", "background": accent, "color": "#FFFFFF", "fontWeight": "600", "textDecoration": "none"}}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18v12H3zM3 7l9 6 9-6"></path></svg>Send by email</a>
</div>
</form>
</div>
</section>

<footer style={{"background": "#0A0E1A", "borderTop": "1px solid #1C2335"}}>
<div style={{"maxWidth": "1200px", "margin": "0 auto", "padding": "28px 32px 36px", "display": "flex", "flexWrap": "wrap", "gap": "12px 24px", "justifyContent": "space-between", "alignItems": "center", "fontSize": "14px", "color": "#8C96AD"}}>
<span>© 2026 Simal Chaudhari · Senior Full Stack Developer</span>
<span style={{"display": "flex", "flexWrap": "wrap", "gap": "4px 24px"}}>
<a href="mailto:simalchaudhari20496@gmail.com" style={{"textDecoration": "none", "padding": "10px 0"}}>Email</a>
<a href={waLink} style={{"textDecoration": "none", "padding": "10px 0"}}>WhatsApp</a>
<a href="#top" style={{"textDecoration": "none", "padding": "10px 0", "color": "#FFFFFF", "fontWeight": "600"}}>Back to top ↑</a>
</span>
</div>
</footer>

</div>
  );
}
