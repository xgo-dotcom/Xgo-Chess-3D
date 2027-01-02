// regression: xgo meta description snippet standard (1 Jan 2027)
{const _mdFs=require('fs');for(const _f of _mdFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_mdFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<meta name="description" content="([^"]*)"/);if(_m&&(_m[1].length<50||_m[1].length>160))throw new Error(_f+' meta description is '+_m[1].length+' characters: search engines truncate the snippet around 160 or ignore an over-long description and invent their own, so keep the controlled honest summary between 50 and 160 characters (full detail belongs on the page)');}}
// regression: xgo 404 favicon standard (1 Jan 2027)
{const _nfFs=require('fs');const _nfP=__dirname+'/404.html';if(_nfFs.existsSync(_nfP)){const _nfH=_nfFs.readFileSync(_nfP,'utf8');const _nfM=_nfH.match(/<link[^>]*rel="icon"[^>]*href="([^"]+)"/);if(!_nfM)throw new Error('404.html must link a favicon so a mistyped deep link still shows the Xgo mark, not the browser blank icon');if(!_nfM[1].startsWith('data:')&&!_nfFs.existsSync(__dirname+'/'+_nfM[1].split('?')[0]))throw new Error('404.html favicon '+_nfM[1]+' must be a file this package actually ships');if(_nfH.includes('icon.svg')&&!_nfFs.existsSync(__dirname+'/icon.svg'))throw new Error('404.html must not reference icon.svg, which this package does not ship');}}
// regression: xgo copyright year rollover standard (1 Jan 2027)
{const _cyFs=require('fs');for(const _f of _cyFs.readdirSync(__dirname)){if(_f==='CHANGELOG.md'||_f==='test.js'||_f==='tests.js')continue;if(!/\.(html|md|txt|js)$/.test(_f)&&_f!=='LICENSE')continue;const _t=_cyFs.readFileSync(__dirname+'/'+_f,'utf8');if(/© 2026(?!–2027)/.test(_t)||/Copyright \(c\) 2026(?!–2027)/.test(_t))throw new Error(_f+' copyright notice must read © 2026–2027 (first published 2026, still updated 2027), not a bare © 2026');}}
// regression: xgo 404 deep-path root standard (1 Jan 2027)
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');const _man=JSON.parse(_nfFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_nf.includes('xgo 404 deep-path root standard')||!_nf.includes(JSON.stringify(_man.name))||!_nf.includes('fetch(root+"manifest.webmanifest"')||!_nf.includes('register(root+"sw.js"'))throw new Error('404.html must find its real package root from a deep mistyped URL (manifest-name probe) so the home link and offline shell do not 404 again');}
// regression: xgo apple-touch-icon PNG standard (1 Jan 2027)
{const _atFs=require('fs');for(const _f of _atFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html'&&f!=='preview.html')){const _h=_atFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<link[^>]*rel="apple-touch-icon"[^>]*>/);if(_m){if(!/href="[^"]+\.png"/.test(_m[0]))throw new Error(_f+' apple-touch-icon must be a PNG file: iOS ignores WebP/SVG touch icons and falls back to a page screenshot');const _href=(_m[0].match(/href="([^"]+)"/)||[])[1];if(_href&&!_atFs.existsSync(__dirname+'/'+_href.split('#')[0].split('?')[0]))throw new Error(_f+' apple-touch-icon PNG missing on disk: '+_href);}}}
// regression: xgo sw cache-write lifetime standard (1 Jan 2027)
{const _cwFs=require('fs');const _cwSw=_cwFs.readFileSync(__dirname+'/sw.js','utf8');if(_cwSw.indexOf('c.put("./index.html"')>=0||_cwSw.indexOf('caches.match(')>=0||_cwSw.split('c.put(req, copy)').length!==3||_cwSw.indexOf('c.match(req, { ignoreSearch: true })')<0||_cwSw.split('event.waitUntil(response.then(() => write).catch(() => {}));').length!==3||_cwSw.split('event.respondWith(response);').length!==3)throw new Error('xgo sw cache-write lifetime standard: sw.js must cache each navigation under its own URL (a 404/companion page must never overwrite the cached home page), fall back offline to that page then ./index.html from its own cache, and tie both cache writes to the fetch event with waitUntil so the browser cannot kill the worker before the upgraded copy is stored');}
// regression: xgo icon precache standard (1 Jan 2027)
{const _ipFs=require('fs');const _ipSw=_ipFs.readFileSync(__dirname+'/sw.js','utf8');const _ipShell=(_ipSw.match(/const SHELL = \[([^\]]*)\]/)||[])[1]||'';if(/icon-[^"']*\.png/.test(_ipShell))throw new Error('sw.js SHELL must not precache install-only icon PNGs (icon-192/512/maskable): the browser fetches them for install, precaching wastes phone data on first visit');const _ipM=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _ipSrcs=(_ipM.icons||[]).map(i=>i.src);for(const _s of ['icon-192.png','icon-512.png','icon-maskable-512.png'])if(!_ipSrcs.includes(_s))throw new Error('manifest.webmanifest must still list '+_s+' as an install icon');}
// regression: xgo maskable icon completion standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _mcSw=_mcFs.readFileSync(__dirname+'/sw.js','utf8');for(const [_mcSrc,_mcPurpose] of [['icon-512.png','any'],['icon-maskable-512.png','maskable']]){const _mcE=(_mc.icons||[]).find(i=>i.src===_mcSrc);if(!_mcE||_mcE.sizes!=='512x512'||_mcE.type!=='image/png'||!String(_mcE.purpose||'').split(/\s+/).includes(_mcPurpose))throw new Error('manifest.webmanifest must declare '+_mcSrc+' as a 512x512 '+_mcPurpose+' PNG install icon so Android install dialogs and adaptive-icon masks show the logo uncropped');const _mcB=_mcFs.readFileSync(__dirname+'/'+_mcSrc);if(_mcB.length<33||_mcB.toString('ascii',1,4)!=='PNG'||_mcB.readUInt32BE(16)!==512||_mcB.readUInt32BE(20)!==512)throw new Error(_mcSrc+' must be a real 512x512 PNG (IHDR)');}}
// regression: xgo content security policy standard (1 Jan 2027)
{const _cspFs=require('fs');for(const _f of ['404.html','index.html']){const _h=_cspFs.readFileSync(__dirname+'/'+_f,'utf8');if(_h.indexOf('xgo content security policy standard')<0||_h.indexOf('http-equiv="Content-Security-Policy"')<0||_h.indexOf("object-src 'none'")<0||_h.indexOf("form-action 'self'")<0||_h.indexOf("base-uri 'self'")<0||_h.indexOf('unsafe-eval')>=0)throw new Error(_f+' must keep the content security policy standard so only its own files load and typed details cannot be posted elsewhere');}}
// regression: xgo sw stale-shell standard (1 Jan 2027)
{const _ssFs=require('fs');const _ss=_ssFs.readFileSync(__dirname+'/sw.js','utf8');if(_ss.indexOf('xgo sw stale-shell standard')<0||_ss.indexOf('-v1000-3"')<0||_ss.indexOf('cache: "reload"')<0||_ss.indexOf('.catch(() => caches.open(CACHE).then((c) => c.match(req)))')<0||_ss.indexOf('hit || fetch')>=0||_ss.indexOf('startsWith(PREFIX)')<0)throw new Error('sw.js must keep the stale-shell standard: network-first shell files with cached offline fallback, v1000-3 cache, reload install and own-prefix cleanup, so upgrades reach installed buyers');}
// regression: xgo deep-link page standard (1 Jan 2027)
{const _dlFs=require('fs');const _dl=_dlFs.readFileSync(__dirname+'/index.html','utf8');if(_dl.indexOf('xgo deep-link page standard')<0||_dl.indexOf('hashchange')<0||_dl.indexOf('location.hash')<0)throw new Error('index.html must keep the deep-link page router so manifest shortcuts and shared #page- links open the named page, not the default page');const _dlM=JSON.parse(_dlFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));for(const _s of (_dlM.shortcuts||[])){const _f=(_s.url||'').split('#')[1];if(_f&&_dl.indexOf('id="'+_f+'"')<0)throw new Error('manifest shortcut must point at a real page id: '+_s.url);}}
// regression: xgo install presentation standard (1 Jan 2027)
{const _ipFs=require('fs');const _ip=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(JSON.stringify(_ip.display_override)!==JSON.stringify(['standalone','minimal-ui'])||!_ip.launch_handler||_ip.launch_handler.client_mode!=='focus-existing'||_ip.prefer_related_applications!==false||(_ip.screenshots!==undefined&&(!Array.isArray(_ip.screenshots)||!_ip.screenshots.length||!_ip.screenshots.every(s=>s.src&&s.sizes&&s.type&&s.label&&(s.form_factor==='wide'||s.form_factor==='narrow')&&_ipFs.existsSync(__dirname+'/'+s.src)))))throw new Error('manifest.webmanifest must keep the install presentation standard: display fallback, single-window launch, no related-app detour, and any declared install screenshot real and labelled');}
// regression: xgo manifest shortcuts standard (1 Jan 2027)
{const _msFs=require('fs');const _ms=JSON.parse(_msFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!Array.isArray(_ms.shortcuts)||_ms.shortcuts.length<2||_ms.shortcuts.length>4||!_ms.shortcuts.every(s=>s.name&&s.url&&s.url.indexOf('#')>0&&Array.isArray(s.icons)&&s.icons.length&&_msFs.existsSync(__dirname+'/'+s.icons[0].src)))throw new Error('manifest.webmanifest must keep 2-4 real section shortcuts with existing icons so long-pressing the installed app icon jumps to a named section');}
// regression: xgo app identity standard (1 Jan 2027)
{const _aiFs=require('fs');const _aiH=_aiFs.readFileSync(__dirname+'/index.html','utf8');if(_aiH.indexOf('property="og:site_name" content="Xgo Australia"')<0||_aiH.indexOf('name="application-name" content="')<0)throw new Error('index.html must keep og:site_name Xgo Australia and application-name so shares and installs name this app properly');const _aiM=JSON.parse(_aiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(_aiM.lang!=='en-AU'||_aiM.dir!=='ltr')throw new Error('manifest.webmanifest must keep lang en-AU and dir ltr');}
// regression: xgo install icons standard (1 Jan 2027)
{const _iiFs=require('fs');const _ii=JSON.parse(_iiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _png=(_ii.icons||[]).filter(i=>i.type==='image/png');for(const _s of ['192x192']){const _e=_png.find(i=>i.sizes===_s);if(!_e||!_iiFs.existsSync(__dirname+'/'+_e.src))throw new Error('manifest.webmanifest must keep a real '+_s+' PNG install icon file');}}
// regression: xgo manifest categories standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _valid=['books','business','education','entertainment','finance','fitness','food','games','government','health','kids','lifestyle','magazines','medical','music','navigation','news','personalization','photo','politics','productivity','security','shopping','social','sports','travel','utilities','weather'];if(!Array.isArray(_mc.categories)||!_mc.categories.length||!_mc.categories.every(c=>_valid.includes(c)))throw new Error('manifest.webmanifest must keep valid W3C categories so install dialogs group this app with its kind');}
// regression: xgo labelled role standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;{const _h=['index.html'].map(_f=>_fs.readFileSync(_read(_f),'utf8')).join('');if(_h.indexOf('role="group" aria-label=')<0)throw new Error('labelled elements must keep role=group so screen readers announce their names');}}
// regression: xgo field focus standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo field focus standard')<0||_h.indexOf('label:has(+input:focus)')<0||_h.indexOf('label:focus-within')<0)throw new Error(_f+' must keep the field focus rule so the question being answered stays highlighted on the phone');}}
// regression: xgo reduced transparency standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo reduced transparency standard')<0||_h.indexOf('prefers-reduced-transparency:reduce')<0||_h.indexOf('backdrop-filter:none!important')<0)throw new Error(_f+' must keep the reduced transparency rule so frosted blur switches off when the buyer turns on Reduce Transparency');}}
// regression: xgo typography marker standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo typography marker standard')<0||_h.indexOf('font-kerning:normal')<0||_h.indexOf('text-rendering:optimizeLegibility')<0||_h.indexOf('::marker')<0)throw new Error(_f+' must keep the typography marker rule so text stays kerned, smoothed and list markers keep the catalogue accent');}}
// regression: xgo native field button standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo native field button standard')<0||_h.indexOf('::-webkit-search-cancel-button')<0||_h.indexOf('::-webkit-inner-spin-button')<0||_h.indexOf('::-webkit-calendar-picker-indicator')<0)throw new Error(_f+' must keep the native field button rule so search clear, number step and date picker buttons stay clear tap targets');}}
// regression: xgo autofill field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo autofill field standard')<0||_h.indexOf(':where(input:-webkit-autofill')<0||_h.indexOf(':where(input:autofill')<0||_h.indexOf('-webkit-text-fill-color:currentColor')<0)throw new Error(_f+' must keep the autofill field rule so browser-filled fields stay readable in the dark theme');}}
// regression: xgo code tab-size standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo code tab-size standard')<0||_h.indexOf(':where(pre,code,textarea){-moz-tab-size:2;')<0||_h.indexOf('tab-size:2}')<0)throw new Error(_f+' must keep the code tab-size rule so indented code and notes stay readable on a phone instead of scrolling sideways');}}
// regression: xgo picture drag standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo picture drag standard')<0||_h.indexOf(':where(img){-webkit-user-drag:none;')<0||_h.indexOf('-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}')<0)throw new Error(_f+' must keep the picture drag rule so long presses and drags on pictures do not pop the phone callout or start a ghost image');}}
// regression: xgo readable text standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo readable text standard')<0||_h.indexOf(':where(small){font-size:max(.85em,12px)}')<0||_h.indexOf(':where(select){text-overflow:ellipsis}')<0)throw new Error(_f+' must keep the readable text rules so fine print stays readable and dropdown choices show an ellipsis when clipped');}}
// regression: xgo safari prefix standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('-webkit-hyphens:auto')<0)throw new Error(_f+' must keep the Safari -webkit- prefixes so hyphenation and glass blur work on iPhone');}}
// regression: xgo responsive image standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo responsive image standard')<0||_h.indexOf(':where(img,video){max-width:100%;height:auto;vertical-align:middle}')<0)throw new Error(_f+' must keep the responsive image rule so pictures fit their card without a baseline gap');}}
// regression: xgo hyphenation standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo hyphenation standard')<0||_h.indexOf('hyphens:auto')<0)throw new Error(_f+' must keep the hyphenation rule so long words break with a hyphen in narrow phone columns');}}
// regression: xgo caret colour standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo caret colour standard')<0||_h.indexOf('caret-color:#38bdf8')<0)throw new Error(_f+' must keep the sky-blue caret rule so the text cursor stays easy to spot in dark fields');}}
// regression: xgo invalid field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo invalid field standard')<0||_h.indexOf(':user-invalid')<0)throw new Error(_f+' must keep the invalid-field outline rule so a field filled in wrongly is easy to spot');}}
// regression: xgo readable navigation label standard (31 Dec 2026)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const [_f,_sels] of [['index.html',['.wheelGroup']]]){const _h=_fs.readFileSync(_read(_f),'utf8');const _hn=_h.replace(/\s+/g,'');for(const _s of _sels){const _i=_hn.indexOf(_s.replace(/\s+/g,'')+'{');if(_i<0)throw new Error(_f+' missing navigation label rule '+_s);const _rule=_hn.slice(_i,_hn.indexOf('}',_i));if(_rule.indexOf('font-size:10px')<0)throw new Error(_f+' navigation label '+_s+' must stay at readable 10px, not shrink below it: '+_rule);}}}
// regression: xgo scrollable region focus standard (31 Dec 2026)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const [_f,_n] of [['index.html',1]]){const _h=_fs.readFileSync(_read(_f),'utf8');const _tags=_h.match(/<[a-z0-9]+\b[^>]*data-xgo-scroll-region[^>]*>/g)||[];if(_tags.length<_n)throw new Error(_f+' must keep its '+_n+' keyboard-focusable scrollable text regions');for(const _t of _tags)if(_t.indexOf('tabindex=')<0)throw new Error(_f+' scrollable region must keep tabindex so keyboard users can scroll it: '+_t);}}
// regression: xgo home-screen status bar standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('apple-mobile-web-app-status-bar-style')<0)throw new Error('index.html must keep the home-screen status bar style so the iPhone status bar matches the dark page');}
// regression: xgo form control fit standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo form control fit standard')<0||_h.indexOf(':where(button,input,select,textarea)')<0)throw new Error('index.html must keep the form control fit rule so controls fit the phone screen');}
// regression: xgo figure margin standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo figure margin standard')<0||_h.indexOf(':where(figure)')<0)throw new Error('index.html must keep the figure margin rule so pictures use the full card width on a phone');}
// regression: xgo media fit standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo media fit standard')<0||_h.indexOf(':where(img,svg,video,iframe)')<0||_h.indexOf('max-width:100%')<0)throw new Error('index.html must keep the media fit rule so pictures and diagrams fit the phone screen');}
// regression: xgo range slider height standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo range slider height standard')<0||_h.indexOf(':where(input[type="range"])')<0||_h.indexOf('height:44px')<0)throw new Error('index.html must keep the range slider height rule so sliders stay a full-size drag target');}
// regression: xgo link underline standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo link underline standard')<0||_h.indexOf('text-underline-offset:.18em')<0)throw new Error('index.html must keep the link underline rule so underlines stay clear of descenders');}
// regression: xgo scrollbar-gutter standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scrollbar-gutter standard')<0||_h.indexOf('scrollbar-gutter:stable')<0)throw new Error('index.html must keep the scrollbar-gutter rule so content does not jump sideways when the page grows');}
// regression: xgo print page-break standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print page-break standard')<0||_h.indexOf('break-inside:avoid')<0||_h.indexOf('break-after:avoid')<0)throw new Error('index.html must keep the print page-break rule so printed plans do not split cards or strand headings');}
// regression: xgo colour-scheme standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo colour-scheme standard')<0||_h.indexOf(':root{color-scheme:')<0)throw new Error('index.html must keep the colour-scheme CSS rule so native controls match the page scheme');}
// regression: xgo print colour standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print colour standard')<0||_h.indexOf('print-color-adjust:exact')<0)throw new Error('index.html must keep the print colour rule so printed badges and check boxes keep their colours');}
// regression: xgo heading wrap standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo heading wrap standard')<0||_h.indexOf('h1,h2,h3{text-wrap:balance}')<0||_h.indexOf('p,li{text-wrap:pretty}')<0)throw new Error('index.html must keep the heading wrap rule so headings do not leave an orphan word');}
// regression: xgo tabular numbers standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo tabular numbers standard')<0||_h.indexOf('body,input,select,textarea,button{')<0)throw new Error('index.html must keep the tabular numbers rule so changing digits do not jitter');}
// regression: xgo interactive cursor standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo interactive cursor standard')<0||_h.indexOf(':where(select,summary,label[for]')<0)throw new Error('index.html must keep the interactive cursor rule so dropdowns, check boxes and labels look clickable');}
// regression: xgo disabled control standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo disabled control standard')<0||_h.indexOf('button:disabled,input:disabled')<0)throw new Error('index.html must keep the disabled control rule so unusable controls look disabled');}
// regression: xgo control font standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control font standard')<0||_h.indexOf(':where(button,input,select,textarea){font-family:inherit}')<0)throw new Error('index.html must keep the control font rule so buttons and fields use the page font, not the browser default UI font');}
// regression: xgo control tap-selection standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control tap-selection standard')<0||_h.indexOf('-webkit-touch-callout:none')<0)throw new Error('index.html must keep the control tap-selection rule so phone taps do not select button labels or pop the long-press callout');}
// regression: xgo placeholder readability standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('::placeholder')<0)throw new Error('index.html must keep the placeholder readability rule so field hints stay readable on phone screens');}
// regression: xgo autocomplete privacy standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _tags=_h.match(/<(?:input|select|textarea)\b[^>]*>/gi)||[];const _bad=_tags.filter(_t=>{if(/autocomplete=|['"]\s*\+|\$\{/i.test(_t))return false;const _m=_t.match(/type=["']?([\w-]+)/i);const _ty=_m?_m[1].toLowerCase():null;return !_ty||['text','number','search','tel','email','url','date','time','month','week','password'].indexOf(_ty)>=0;});if(_bad.length)throw new Error('text-like fields must declare autocomplete so phone autofill cannot drop saved personal details into local plans: '+_bad[0]);}
// regression: xgo long-word wrap standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo long-word wrap standard')<0)throw new Error('index.html must keep the long-word wrap rule so long addresses and names stay inside the phone screen');}
// regression: xgo scroll-padding standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scroll-padding standard')<0)throw new Error('index.html must keep the scroll-padding rule so section links and focus land clear of the fixed navigation bars');}
// regression: xgo structured-data standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _m=_h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);if(!_m)throw new Error('index.html must keep its schema.org JSON-LD block');const _j=JSON.parse(_m[1]);if(_j['@type']!=='WebApplication'||!_j.name||!_j.description)throw new Error('JSON-LD must describe this WebApplication');}
// regression: xgo manifest standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('rel="manifest" href="manifest.webmanifest"')<0)throw new Error('index.html must link manifest.webmanifest (phone home-screen install)');const _m=JSON.parse(_fs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_m.name||!_m.short_name||_m.start_url!=='./index.html'||_m.display!=='standalone'||!Array.isArray(_m.icons)||!_m.icons.length||!_fs.existsSync(__dirname+'/'+_m.icons[0].src))throw new Error('manifest.webmanifest must name the app, start at ./index.html, display standalone and point at a real icon file');}
// regression: no false 'no external links' claim — the Stripe subscription link is disclosed as the only external link (external-links claim pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _r=_fs.readFileSync(__dirname+'/README.md','utf8');const _ext=[...new Set([..._h.matchAll(/href=["'](https?:\/\/[^"']+)/g)].map(m=>m[1]))];if(_ext.length!==1||!_ext[0].startsWith('https://buy.stripe.com/'))throw new Error('external links changed: '+_ext.join(','));if(/no external links[.,)]/.test(_h)||_h.includes('no external links and'))throw new Error('absolute no-external-links claim is back in index.html');if(!_h.includes('only external link'))throw new Error('Stripe link not disclosed as only external link');if(_r.includes('no external links.')||_r.includes('no external links,'))throw new Error('absolute no-external-links claim is back in README.md');}
// regression: README Files lists GOOGLE-PLAY.md; Play account status current (readme-files pass 31 Dec 2026)
{const _fs=require('fs');const _r=_fs.readFileSync(__dirname+'/README.md','utf8');const _g=_fs.readFileSync(__dirname+'/GOOGLE-PLAY.md','utf8');if(!_r.includes('`GOOGLE-PLAY.md`'))throw new Error('README Files missing GOOGLE-PLAY.md');if(_g.includes('not yet paid')||!_g.includes('created and paid on 30 Dec 2026')||!_g.includes('identity verification is **verified**'))throw new Error('GOOGLE-PLAY.md account status stale');}
// regression: no duplicate attributes / no alert() export (markup-export pass 31 Dec 2026)
{const _fs=require('fs');for(const _f of _fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='preview.html')){const _h=_fs.readFileSync(__dirname+'/'+_f,'utf8').replace(/<script[\s\S]*?<\/script>/gi,'');if(_h.includes('role="status" role="status"'))throw new Error('duplicate role guard failed: '+_f);if(/<line x1="\d+" y2=/.test(_h))throw new Error('svg line y1 guard failed: '+_f);}const _i=_fs.readFileSync(__dirname+'/index.html','utf8');if(_i.includes('alert("Download blocked'))throw new Error('alert export guard failed');if(_i.includes('id="export"')&&(!_i.includes('id="copyReport"')||!_i.includes('id="exportStatus"')))throw new Error('copy report guard failed');if(_i.includes('placeholder="src:port - autocapitalize='))throw new Error('packet textarea guard failed');}
// regression: help/search keyboard settings + full control names (keyboard-field pass 31 Dec 2026)
{const _fs=require('fs');for(const _f of _fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='preview.html')){const _h=_fs.readFileSync(__dirname+'/'+_f,'utf8').replace(/<script[\s\S]*?<\/script>/gi,'');for(const _m of _h.matchAll(/<input\b[^>]*>/gi)){const _t=_m[0];if((_t.includes('id="xgo-help-input"')||_t.includes('type="search"'))&&(!_t.includes('autocapitalize="none"')||!_t.includes('autocorrect="off"')||!_t.includes('spellcheck="false"')))throw new Error('keyboard-field guard failed: '+_f);if(_t.includes('type="datetime-local"')&&!_t.includes('autocomplete="off"'))throw new Error('datetime guard failed: '+_f);}for(const _bad of ['aria-label="Temp"','aria-label="Fq"','aria-label="Amp"','aria-label="Input field"','aria-label="Age Sel"','aria-label="Harmony Sel"','aria-label="Device Sel"'])if(_h.includes(_bad))throw new Error('generic-label guard failed: '+_f);}}
// regression: share-card tags / link names / en-AU locale (share-card pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('property="og:image"')||!_h.includes('property="og:image:alt"')||!_h.includes('name="twitter:image"'))throw new Error('share-card guard failed');}
// regression: selection/contrast CSS + honest colour scheme (contrast pass 30 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('::selection')||!_h.includes('prefers-contrast:more')||_h.includes('name="color-scheme" content="light dark"'))throw new Error('contrast/selection guard failed');}
{/* decorative icon guard: emoji/symbol icon spans beside text labels are aria-hidden so screen readers announce the label once, not the icon name too */const _diFs=require('fs');for(const _f of _diFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_diFs.readFileSync(__dirname+'/'+_f,'utf8');for(const _m of _h.matchAll(/<span class="(?:ic|ico|icon|emoji)(?: [^"]*)?"([^>]*)>/g)){if(!_m[1].includes('aria-hidden="true"'))throw new Error('decorative icon span not aria-hidden in '+_f);}}}
{/* xgo help share guard: /share uses native share sheet with copy-link fallback; help keywords match whole words, cancel/refund wins */const _hsFs=require('fs');const _hsFiles=_hsFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html');const _hsHtml=_hsFiles.map(f=>_hsFs.readFileSync(__dirname+'/'+f,'utf8')).find(h=>h.includes('__xgoHelp'));if(_hsHtml){for(const _m of ['navigator.share','AbortError','Page link copied','sharePage','respond(c)','respond(q)'])if(!_hsHtml.includes(_m))throw new Error('help share guard missing: '+_m);if(_hsHtml.includes('q.indexOf(K[i][1][j])'))throw new Error('help bot substring keyword matching returned (display/bottom false positives)');}}
{const _kbFs=require('fs');for(const _f of _kbFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_kbFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.includes('interactive-widget=resizes-content'))throw new Error('phone keyboard viewport guard missing in '+_f);const _s=_h.replace(/data:[^"')\s]+/g,'data:');for(const _m of _s.matchAll(/([a-z-]+)\s*:\s*([^;{}]*?\d+(?:\.\d+)?vh[^;{}]*)(;|})/gi)){const _dvh=_m[2].trim().replace(/(\d+(?:\.\d+)?)vh/g,'$1dvh');if(!new RegExp('^\\s*'+_m[1]+'\\s*:\\s*'+_dvh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(_s.slice(_m.index+_m[0].length)))throw new Error('vh declaration without dvh twin in '+_f+': '+_m[1]+':'+_m[2].trim());}}}
{const _osFs=require('fs');for(const _f of _osFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_osFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('overscroll-behavior-y:none'))throw new Error('pull-to-refresh guard missing in '+_f);if(!_h.includes('-webkit-tap-highlight-color:transparent'))throw new Error('tap-highlight guard missing in '+_f);}}
{const _taFs=require('fs');for(const _f of _taFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_taFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('touch-action:manipulation'))throw new Error('phone tap guard missing (double-tap zoom delay) in '+_f);if(!_h.includes('accent-color'))throw new Error('native-control accent colour missing in '+_f);}}
{/* stuck-input guard: interrupted touch/keys must not stick */const _siFs=require('fs'),_siPath=require('path');for(const _f of _siFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_siFs.readFileSync(_siPath.join(__dirname,_f),'utf8');if(!_h.includes("pointercancel"))throw new Error('interrupted input must clear stuck state (pointercancel) in '+_f);}}
{const _rmFs=require('fs'),_rmPath=require('path');for(const _f of _rmFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_rmFs.readFileSync(_rmPath.join(__dirname,_f),'utf8');if(/behavior\s*:\s*['"]smooth['"]/.test(_h))throw new Error('JS smooth scrolling must respect prefers-reduced-motion in '+_f);}}
"use strict";
const fs=require("fs"),path=require("path");
const dir=__dirname;
let pass=0,fail=0;
function ok(cond,name){if(cond){pass++;}else{fail++;console.log("FAIL:",name);}}
function eq(a,b,name){ok(a===b,name+" (got "+JSON.stringify(a)+", want "+JSON.stringify(b)+")");}

const files=fs.readdirSync(dir).sort();
eq(files.length,24,"exactly 24 files");
["index.html", "sw.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon.webp", "README.md", "LICENSE", "PRIVACY.md", "CODEOWNERS", "CONTRIBUTING.md", "404.html", "BRANCH-PROTECTION.md", "CHANGELOG.md", "CODE_OF_CONDUCT.md", "manifest.webmanifest", "test.js", ".editorconfig", ".gitattributes", ".editorconfig", ".gitattributes", ".gitignore", "SECURITY.md", "SUPPORT.md", "GOOGLE-PLAY.md"]
 .forEach(f=>ok(files.includes(f),"has "+f));
const html=fs.readFileSync(path.join(dir,"index.html"),"utf8");
const readme=fs.readFileSync(path.join(dir,"README.md"),"utf8");

// Style / spec
ok(html.includes("v1000.0"),"v1000.0");
ok(html.includes("A$20/month"),"A$20/month");
ok(html.includes("By Joel Garland"),"By Joel Garland");
ok(html.includes("15.5px"),"smaller clearer font");
ok(html.includes("How it works — picture guide"),"picture guide");
ok(html.includes('class="bottomwheel"'),"bottom horizontal scroll wheel");
ok(!html.includes('class="rail"')&&!html.includes(".rail{"),"left rail removed");
ok(html.includes("position:fixed")&&html.includes("bottom:0")&&html.includes("overflow-x:auto"),"fixed bottom bar scrolls sideways");
ok(html.includes('addEventListener("wheel"')&&html.includes("bottomWheel.scrollLeft+=e.deltaY")&&html.includes("e.preventDefault()"),"mouse wheel converts to horizontal scroll");
ok(html.includes("-webkit-overflow-scrolling:touch")&&html.includes("touch-action:pan-x"),"swipe sideways on touch");
ok(html.includes("scrollActiveIntoView")&&html.includes('b.setAttribute("aria-current","page")'),"active button highlighted and scrolled into view");
ok(html.includes("padding:12px 8px 128px"),"bottom padding clears fixed bar");
ok(html.includes("AI-generated illustration — not a photograph"),"AI picture labelled");
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+|schema\.org)/g,"")),"no external URLs except Stripe/PayPal subscription");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(!/<script[^>]+src=/.test(html),"no external scripts");
ok(!/<link[^>]+rel="stylesheet"/.test(html),"no external stylesheet");
const iconB64=fs.readFileSync(path.join(dir,"icon.webp")).toString("base64");
ok(html.split(iconB64).length-1>=2,"icon embedded favicon+watermark byte-for-byte (touch icon is PNG file)");

// Features present
["Human Roman pieces","EMPEROR","EMPRESS","CENTURION","AUGUR","GLADIATOR","LEGIONARY",
 "Undo","Pause","Hint","Flip board","New game","Camera","White view","Black view","Top down",
 "Low cinematic","Side angle","tilt","yaw","zoom","difficulty","Resign","Copy moves",
 "No online play","not real people","localStorage","prefers-reduced-motion"]
 .forEach(s=>ok(html.includes(s),"feature: "+s));
["humanBtn","undoBtn","pauseBtn","resumeBtn","hintBtn","flipBtn","newBtn","board","pauseveil","moveList"]
 .forEach(id=>ok(html.includes('id="'+id+'"'),"id "+id));

// Extract pure logic and test it
const start=html.indexOf("const ChessLogic=");
const end=html.indexOf("/* ===== UI ===== */");
ok(start>=0&&end>start,"logic block found");
const ChessLogic=eval(html.slice(start,end)+";ChessLogic;");
const L=ChessLogic;
let st=L.startState();
eq(st.board.filter(Boolean).length,32,"32 pieces at start");
eq(L.legalMoves(st).length,20,"20 opening moves");
eq(L.status(st).over,false,"not over at start");

// Fool's mate: f3 e5 g4 Qh4#
function play(st,names){
  for(const want of names){
    const m=L.legalMoves(st).find(m=>L.moveName(st,m)===want);
    if(!m)throw new Error("move not found: "+want+" in "+L.legalMoves(st).map(m=>L.moveName(st,m)).join(","));
    st=L.applyMove(st,m);
  }
  return st;
}
let mate=play(L.startState(),["f3","e5","g4","Qh4#"]);
let ms=L.status(mate);
ok(ms.over&&ms.result==="b"&&ms.reason==="checkmate","fool's mate is checkmate for Black");

// Castling both sides, and not through check
let castle=play(L.startState(),["e4","e5","Nf3","Nc6","Bc4","Bc5","O-O","Nf6"]);
eq(castle.board[62].t,"k","white king castled to g1");
eq(castle.board[61].t,"r","white rook on f1 after O-O");
let castleQ=play(L.startState(),["d4","d5","Nc3","Nc6","Bf4","Bf5","Qd2","Qd7","O-O-O"]);
eq(castleQ.board[58].t,"k","white king castled to c1");
eq(castleQ.board[59].t,"r","white rook on d1 after O-O-O");

// En passant
let ep=play(L.startState(),["e4","a6","e5","d5","exd6"]);
eq(ep.board[19].t,"p","en passant pawn lands d6");
eq(ep.board[27],null,"en passant captured pawn removed");

// Promotion choice (all four offered)
let promoSt=L.startState();
promoSt.board=new Array(64).fill(null);
promoSt.board[8]={t:"p",c:"w"};promoSt.board[60]={t:"k",c:"w"};promoSt.board[4]={t:"k",c:"b"};
promoSt.turn="w";promoSt.castling={wK:false,wQ:false,bK:false,bQ:false};
const promos=L.legalMoves(promoSt).filter(m=>m.promotion);
eq(promos.length,4,"four promotion choices");
eq(L.applyMove(promoSt,promos.find(m=>m.promotion==="n")).board[0].t,"n","underpromote to knight (gladiator)");

// Pinned piece cannot expose king
let pin=L.startState();
pin.board=new Array(64).fill(null);
pin.board[60]={t:"k",c:"w"};pin.board[52]={t:"n",c:"w"};pin.board[4]={t:"r",c:"b"};pin.board[0]={t:"k",c:"b"};
pin.turn="w";pin.castling={wK:false,wQ:false,bK:false,bQ:false};
ok(!L.legalMoves(pin).some(m=>m.from===52),"pinned knight has no moves");

// Stalemate
let stale=L.startState();
stale.board=new Array(64).fill(null);
stale.board[0]={t:"k",c:"b"};stale.board[10]={t:"q",c:"w"};stale.board[18]={t:"k",c:"w"};
stale.turn="b";stale.castling={wK:false,wQ:false,bK:false,bQ:false};
let ss=L.status(stale);
ok(ss.over&&ss.result==="draw"&&ss.reason==="stalemate","stalemate is a draw");

// Insufficient material + 50-move
let bare=L.startState();
bare.board=new Array(64).fill(null);
bare.board[60]={t:"k",c:"w"};bare.board[4]={t:"k",c:"b"};bare.turn="w";
eq(L.status(bare).reason,"insufficient material","K vs K draw");
let fifty=play(L.startState(),["Nf3","Nf6"]);fifty.half=100;
eq(L.status(fifty).reason,"50-move rule","50-move draw");

// Bot: finds mate in 1, captures hanging queen, legal at all depths
let mateIn1=play(L.startState(),["f3","e5","g4"]);
eq(L.moveName(mateIn1,L.bestMove(mateIn1,2,0)),"Qh4#","bot finds mate in 1");
let hang=L.startState();
hang.board=new Array(64).fill(null);
hang.board[60]={t:"k",c:"w"};hang.board[4]={t:"k",c:"b"};
hang.board[27]={t:"q",c:"b"};hang.board[36]={t:"p",c:"w"};
hang.turn="w";hang.castling={wK:false,wQ:false,bK:false,bQ:false};
eq(L.bestMove(hang,2,0).capture,"q","bot captures hanging queen");
for(const d of[1,2,3]){
  const m=L.bestMove(L.startState(),d,0);
  ok(m&&L.legalMoves(L.startState()).some(x=>x.from===m.from&&x.to===m.to),"bot depth "+d+" legal");
}
// Bot vs bot short game stays legal
let game=L.startState();
for(let i=0;i<24;i++){
  const s=L.status(game);if(s.over)break;
  const m=L.bestMove(game,2,20);
  ok(!!m,"bot game move "+i+" exists");
  game=L.applyMove(game,m);
}
ok(game.board.filter(p=>p&&p.t==="k").length===2,"both kings survive bot game");

// Evaluation sanity
eq(L.evaluate(L.startState().board),0,"start position evaluates level");
// Big board / focus / label fixes
ok(html.includes("width:min(100%,760px)"),"board full container width not viewport");
ok(!html.includes("94vw"),"board no longer 94vw");
ok(html.includes("game-focus"),"game focus mode");
ok(html.includes("enterGameFocus"),"Play enters game focus");
ok(html.includes("requestFullscreen"),"fullscreen attempted with fallback");
ok(html.includes('id="bigBtn"')&&html.includes('id="exitBigBtn"'),"big/exit buttons");
ok(html.includes('"EMP"')&&html.includes('"CENT"')&&html.includes('"GLAD"')&&html.includes('"LEG"'),"short Roman labels");
ok(html.includes("ROMAN[p.t][2]"),"board uses short label");
ok(html.includes("max-width:96%"),"label capped to square");
ok(html.includes("romanLegend"),"Roman label legend");
ok(readme.includes("Big board"),"README documents big board");
ok(readme.includes("Human Roman pieces"),"README documents Roman toggle");
ok(readme.includes("No online play")||readme.includes("no online"),"README honest limits");


// Board scrolls up/down only; controls inside the board
ok(html.includes("touch-action:pan-y"),"board touch scrolls up/down only");
ok(html.includes("overscroll-behavior-x:none"),"no sideways overscroll");
ok(!html.includes("drag.yaw"),"drag does not swing sideways");
const stageHtml=html.slice(html.indexOf('id="stage"'),html.indexOf('id="trayBottom"'));
["boardControls","undoBtn","pauseBtn","hintBtn","newBtn","flipBtn","humanBtn","soundBtn","bigBtn","promo"]
 .forEach(id=>ok(stageHtml.includes('id="'+id+'"'),"inside board: "+id));
["Game","Learn","Support"].forEach(g=>ok(html.includes('<div class="wheelGroup" role="presentation">'+g+"</div>")&&html.includes('data-category="'+g+'"'),"inline category label: "+g));
["play","guide","help"].forEach(pg=>ok(html.includes('data-page="'+pg+'"'),"wheel button: "+pg));
ok(html.includes('id="bottomWheel"')&&html.indexOf('id="bottomWheel"')>html.indexOf("</main>"),"wheel sits after main, not a left rail");
ok(readme.includes("bottom horizontal scroll wheel"),"README documents bottom scroll wheel");
ok(!readme.includes("left rail")&&!readme.includes("left scrolling"),"README no left rail");
ok(html.includes("audioCtx.state==='suspended'"),'audio resumed if suspended');
{const _h=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8');if(!_h.includes('viewport-fit=cover')||!_h.includes('safe-area-inset-bottom')){console.log('FAIL iPhone safe-area needs viewport-fit=cover');process.exit(1);}}
{const _ntFs=require('fs');const _ntHtml=_ntFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')).map(f=>_ntFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');const _ntLinks=_ntHtml.match(/<a\b[^>]*target=["']?_blank[^>]*>[\s\S]*?<\/a>/gi)||[];const _ntBad=_ntLinks.filter(a=>!/aria-label="[^"]*\(opens in a new tab\)"/i.test(a)&&!/new tab/i.test(a.replace(/<[^>]+>/g,' ')));if(_ntBad.length)throw new Error('new-tab links must announce (opens in a new tab): '+_ntBad.length);}
// Regression 30 Dec 2026: timers must not rely on tick-counting (suspended/throttled ticks ran long or froze clocks).
{const _h=require('fs').readFileSync(__dirname+'/index.html','utf8');ok(_h.includes('clocks[state.turn]-=delta')&&!_h.includes('clocks[state.turn]-=1'),'chess clocks charge real elapsed time, not 1s per tick');}
// regression guards revived 1 Jan 2027: these checks were appended after the summary process.exit below and never ran; they now run before it
{const _fs=require('fs'),_path=require('path');for(const _f of _fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_fs.readFileSync(_path.join(__dirname,_f),'utf8');const _bad=[..._h.matchAll(/<button\b([^>]*)>([^<]{1,3})<\/button>/g)].filter(m=>!m[1].includes('aria-label')&&(m[1].includes('title=')||m[1].includes('emote')||m[1].includes('pin-back')));const _live=[..._h.matchAll(/<\w+\b[^>]*\bid="(?:toast|status|msg|message)"[^>]*>/g)].filter(m=>!m[0].includes('aria-live'));if(_bad.length||_live.length){console.log('FAIL icon buttons need aria-labels and status areas need aria-live in '+_f);process.exit(1);}}}

{const _izFs=require('fs'),_izPath=require('path');const _izHtml=_izFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_izFs.readFileSync(_izPath.join(__dirname,f),'utf8')).join('\n');if(!_izHtml.includes('xgo-no-ios-zoom'))throw new Error('phone field-size guard missing: fields under 16px make iPhone Safari auto-zoom on focus');}

{const _iwFs=require('fs'),_iwPath=require('path');let _iwBad=0;for(const _f of _iwFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_iwFs.readFileSync(_iwPath.join(__dirname,_f),'utf8').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');for(const _m of _h.matchAll(/<img\b[^>]*>/gi)){const _t=_m[0];const _s=_t.match(/\bsrc="([^"]+)"/i)||_t.match(/\bsrc='([^']+)'/i);if(!_s)continue;if(/^https?:/i.test(_s[1]))continue;if(!/\bwidth="\d+"/i.test(_t)||!/\bheight="\d+"/i.test(_t))_iwBad++;}}if(_iwBad)throw new Error('static images need width+height so phones do not layout-shift while they load: '+_iwBad+' missing');}

{const _giFs=require('fs');const _gi=_giFs.readFileSync(__dirname+'/.gitignore','utf8').split(/\r?\n/).map(s=>s.trim());for(const _p of ['*.keystore','*.jks','key.properties','local.properties','*.aab','*.apk','.gradle/','__pycache__/','*.pyc'])if(!_gi.includes(_p))throw new Error('.gitignore must ignore '+_p+' (signing keys/local files must never be committed)');}

{const _hpFs=require('fs');const _hp=_hpFs.readFileSync(__dirname+'/index.html','utf8');if(_hp.includes('data-xgo-help')||_hp.includes('xgo-help-root'))throw new Error('support chat is webpage-only: no Xgo Help panel in package pages');}
// regression: xgo-hero-priority-guard (1 Jan 2027) first-screen hero/front-screen images must load eager with fetchpriority=high, never lazy
{const _fpFs=require('fs'),_fpPath=require('path');let _fpBad=0;for(const _f of _fpFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_fpFs.readFileSync(_fpPath.join(__dirname,_f),'utf8').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');for(const _m of _h.matchAll(/<img\b[^>]*>/gi)){const _t=_m[0];if(!/class="(?:xkf-bg|hero|heroimg)"/.test(_t))continue;if(!/loading="eager"/.test(_t)||!/fetchpriority="high"/.test(_t))_fpBad++;}}if(_fpBad)throw new Error('first-screen hero/front-screen images must load eager with fetchpriority=high, not lazy: '+_fpBad);}
// regression: agent9 chess playability fixes (2 Jan 2027)
{const _a9Fs=require('fs');const _a9=_a9Fs.readFileSync(__dirname+'/index.html','utf8');if(_a9.includes('url("icon-512.png")'))throw new Error('front screen must not reference icon-512.png (not in repo, 404 live)');if(!_a9.includes('heroBg'))throw new Error('agent9 fix missing: '+'heroBg');if(!_a9.includes('#gameCard'))throw new Error('agent9 fix missing: '+'#gameCard');if(!_a9.includes('syncSound'))throw new Error('agent9 fix missing: '+'syncSound');if(!_a9.includes('resigned'))throw new Error('agent9 fix missing: '+'resigned');if(!_a9.includes('colorOf'))throw new Error('agent9 fix missing: '+'colorOf');}
console.log(pass+" passed, "+fail+" failed");
{const _swFs=require('fs');const _sw=_swFs.readFileSync(__dirname+'/sw.js','utf8');const _swIdx=_swFs.readFileSync(__dirname+'/index.html','utf8');if(!_sw.includes('xgo-chess-3d-v1000-3')||!_sw.includes('req.mode === "navigate"')||!_sw.includes('startsWith(PREFIX)')||!_swIdx.includes('serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('offline shell: sw.js, own-cache cleanup and registration required');}
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');if(!_nf.includes('navigator.serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('xgo 404 offline-shell standard: 404.html must register sw.js so a mistyped first visit still installs the offline shell');}
{const _suFs=require('fs');const _su=_suFs.readFileSync(__dirname+'/index.html','utf8');if(!_su.includes('register("sw.js",{updateViaCache:"none"})')||!_su.includes('visibilitychange')||!_su.includes('reg.update'))throw new Error('xgo sw update-check standard: index.html must register sw.js with updateViaCache none and re-check for updates when the installed app is brought back to the front, so upgrades reach buyers');}
process.exit(fail?1:0);

// regression: xgo front screen standard (2 Jan 2027)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');
for(const _s of ['id="xgo-front"','Start Play','>Options<','>Settings<','How to Play','xgo-page-options','xgo-page-settings','xgo-page-how','100dvh','display:none!important','icon-512.png'])if(!_h.includes(_s))throw new Error('front screen missing: '+_s);
if(!_fs.existsSync(__dirname+'/icon-512.png'))throw new Error('front screen title picture missing');}
