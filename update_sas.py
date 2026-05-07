import re

with open('src/pages/SAS.jsx', 'r') as f:
    content = f.read()

# First group of accordions (line 33)
content = re.sub(
    r'<div className="accordion-item border-b border-deep-evergreen/10" tabIndex=\{0\}>\s*<button className="flex justify-between items-center w-full py-4 text-left group">\s*<span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">The SAS Core Definition</span>\s*<span className="material-symbols-outlined text-clay-gold transition-transform duration-300">expand_more</span>\s*</button>',
    r'<div className={`accordion-item border-b border-deep-evergreen/10 ${openAccordions["core"] ? "active" : ""}`} tabIndex={0}>\n                <button \n                  className="flex justify-between items-center w-full py-4 text-left group" \n                  onClick={() => toggleAccordion("core")} \n                  aria-expanded={!!openAccordions["core"]} \n                  aria-controls="accordion-content-core"\n                >\n                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">The SAS Core Definition</span>\n                  <span className={`material-symbols-outlined text-clay-gold transition-transform duration-300 ${openAccordions["core"] ? "rotate-180" : ""}`}>expand_more</span>\n                </button>',
    content
)
content = re.sub(
    r'<div className="accordion-content">',
    r'<div id="accordion-content-core" className={`accordion-content ${openAccordions["core"] ? "max-h-96 py-4" : ""}`}>',
    content,
    count=1
)

content = re.sub(
    r'<div className="accordion-item border-b border-deep-evergreen/10" tabIndex=\{0\}>\s*<button className="flex justify-between items-center w-full py-4 text-left group">\s*<span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Practical Execution</span>\s*<span className="material-symbols-outlined text-clay-gold transition-transform duration-300">expand_more</span>\s*</button>',
    r'<div className={`accordion-item border-b border-deep-evergreen/10 ${openAccordions["execution"] ? "active" : ""}`} tabIndex={0}>\n                <button \n                  className="flex justify-between items-center w-full py-4 text-left group" \n                  onClick={() => toggleAccordion("execution")} \n                  aria-expanded={!!openAccordions["execution"]} \n                  aria-controls="accordion-content-execution"\n                >\n                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Practical Execution</span>\n                  <span className={`material-symbols-outlined text-clay-gold transition-transform duration-300 ${openAccordions["execution"] ? "rotate-180" : ""}`}>expand_more</span>\n                </button>',
    content
)
content = re.sub(
    r'<div className="accordion-content">',
    r'<div id="accordion-content-execution" className={`accordion-content ${openAccordions["execution"] ? "max-h-96 py-4" : ""}`}>',
    content,
    count=1
)

content = re.sub(
    r'<div className="accordion-item border-b border-deep-evergreen/10" tabIndex=\{0\}>\s*<button className="flex justify-between items-center w-full py-4 text-left group">\s*<span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Scientific Integrity</span>\s*<span className="material-symbols-outlined text-clay-gold transition-transform duration-300">expand_more</span>\s*</button>',
    r'<div className={`accordion-item border-b border-deep-evergreen/10 ${openAccordions["scientific"] ? "active" : ""}`} tabIndex={0}>\n                <button \n                  className="flex justify-between items-center w-full py-4 text-left group" \n                  onClick={() => toggleAccordion("scientific")} \n                  aria-expanded={!!openAccordions["scientific"]} \n                  aria-controls="accordion-content-scientific"\n                >\n                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Scientific Integrity</span>\n                  <span className={`material-symbols-outlined text-clay-gold transition-transform duration-300 ${openAccordions["scientific"] ? "rotate-180" : ""}`}>expand_more</span>\n                </button>',
    content
)
content = re.sub(
    r'<div className="accordion-content">',
    r'<div id="accordion-content-scientific" className={`accordion-content ${openAccordions["scientific"] ? "max-h-96 py-4" : ""}`}>',
    content,
    count=1
)

# Second group of accordions (line 342)
content = re.sub(
    r'<div className="accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group cursor-pointer transition-all hover:bg-white/10" tabIndex=\{0\}>\s*<div className="flex items-center gap-6">',
    r'<div className={`accordion-item bg-white/5 rounded-lg border border-white/10 p-6 transition-all ${openAccordions["recordkeeping"] ? "bg-white/10" : ""}`}>\n                  <button \n                    className="flex items-center gap-6 w-full text-left cursor-pointer group-hover:bg-white/10" \n                    onClick={() => toggleAccordion("recordkeeping")} \n                    aria-expanded={!!openAccordions["recordkeeping"]} \n                    aria-controls="accordion-content-recordkeeping"\n                  >',
    content
)
content = re.sub(
    r'<span className="text-white font-bold text-lg">Standardized Recordkeeping</span>\s*</div>',
    r'<span className="text-white font-bold text-lg">Standardized Recordkeeping</span>\n                  </button>',
    content
)
content = re.sub(
    r'<div className="accordion-content text-white/60 text-sm pl-12 mt-4">',
    r'<div id="accordion-content-recordkeeping" className={`accordion-content text-white/60 text-sm pl-12 mt-4 ${openAccordions["recordkeeping"] ? "max-h-96 py-4" : ""}`}>',
    content,
    count=1
)

content = re.sub(
    r'<div className="accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group cursor-pointer transition-all hover:bg-white/10" tabIndex=\{0\}>\s*<div className="flex items-center gap-6">',
    r'<div className={`accordion-item bg-white/5 rounded-lg border border-white/10 p-6 transition-all ${openAccordions["fertility"] ? "bg-white/10" : ""}`}>\n                  <button \n                    className="flex items-center gap-6 w-full text-left cursor-pointer group-hover:bg-white/10" \n                    onClick={() => toggleAccordion("fertility")} \n                    aria-expanded={!!openAccordions["fertility"]} \n                    aria-controls="accordion-content-fertility"\n                  >',
    content
)
content = re.sub(
    r'<span className="text-white font-bold text-lg">Soil Fertility Management</span>\s*</div>',
    r'<span className="text-white font-bold text-lg">Soil Fertility Management</span>\n                  </button>',
    content
)
content = re.sub(
    r'<div className="accordion-content text-white/60 text-sm pl-12 mt-4">',
    r'<div id="accordion-content-fertility" className={`accordion-content text-white/60 text-sm pl-12 mt-4 ${openAccordions["fertility"] ? "max-h-96 py-4" : ""}`}>',
    content,
    count=1
)

content = re.sub(
    r'<div className="accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group cursor-pointer transition-all hover:bg-white/10" tabIndex=\{0\}>\s*<div className="flex items-center gap-6">',
    r'<div className={`accordion-item bg-white/5 rounded-lg border border-white/10 p-6 transition-all ${openAccordions["audit"] ? "bg-white/10" : ""}`}>\n                  <button \n                    className="flex items-center gap-6 w-full text-left cursor-pointer group-hover:bg-white/10" \n                    onClick={() => toggleAccordion("audit")} \n                    aria-expanded={!!openAccordions["audit"]} \n                    aria-controls="accordion-content-audit"\n                  >',
    content
)
content = re.sub(
    r'<span className="text-white font-bold text-lg">Audit Preparedness Protocols</span>\s*</div>',
    r'<span className="text-white font-bold text-lg">Audit Preparedness Protocols</span>\n                  </button>',
    content
)
content = re.sub(
    r'<div className="accordion-content text-white/60 text-sm pl-12 mt-4">',
    r'<div id="accordion-content-audit" className={`accordion-content text-white/60 text-sm pl-12 mt-4 ${openAccordions["audit"] ? "max-h-96 py-4" : ""}`}>',
    content,
    count=1
)


with open('src/pages/SAS.jsx', 'w') as f:
    f.write(content)
