import re

with open('src/pages/SAS.jsx', 'r') as f:
    content = f.read()

# First group of accordions
content = content.replace(
'''              <div className="accordion-item border-b border-deep-evergreen/10" tabIndex={0}>
                <button className="flex justify-between items-center w-full py-4 text-left group">
                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">The SAS Core Definition</span>
                  <span className="material-symbols-outlined text-clay-gold transition-transform duration-300">expand_more</span>
                </button>
                <div className="accordion-content">''',
'''              <div className={`accordion-item border-b border-deep-evergreen/10 ${openAccordions["core"] ? "active" : ""}`}>
                <button
                  className="flex justify-between items-center w-full py-4 text-left group"
                  onClick={() => toggleAccordion("core")}
                  aria-expanded={!!openAccordions["core"]}
                  aria-controls="accordion-content-core"
                >
                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">The SAS Core Definition</span>
                  <span className={`material-symbols-outlined text-clay-gold transition-transform duration-300 ${openAccordions["core"] ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div id="accordion-content-core" className={`accordion-content ${openAccordions["core"] ? "max-h-96 py-4" : ""}`}>'''
)

content = content.replace(
'''              <div className="accordion-item border-b border-deep-evergreen/10" tabIndex={0}>
                <button className="flex justify-between items-center w-full py-4 text-left group">
                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Practical Execution</span>
                  <span className="material-symbols-outlined text-clay-gold transition-transform duration-300">expand_more</span>
                </button>
                <div className="accordion-content">''',
'''              <div className={`accordion-item border-b border-deep-evergreen/10 ${openAccordions["execution"] ? "active" : ""}`}>
                <button
                  className="flex justify-between items-center w-full py-4 text-left group"
                  onClick={() => toggleAccordion("execution")}
                  aria-expanded={!!openAccordions["execution"]}
                  aria-controls="accordion-content-execution"
                >
                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Practical Execution</span>
                  <span className={`material-symbols-outlined text-clay-gold transition-transform duration-300 ${openAccordions["execution"] ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div id="accordion-content-execution" className={`accordion-content ${openAccordions["execution"] ? "max-h-96 py-4" : ""}`}>'''
)

content = content.replace(
'''              <div className="accordion-item border-b border-deep-evergreen/10" tabIndex={0}>
                <button className="flex justify-between items-center w-full py-4 text-left group">
                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Scientific Integrity</span>
                  <span className="material-symbols-outlined text-clay-gold transition-transform duration-300">expand_more</span>
                </button>
                <div className="accordion-content">''',
'''              <div className={`accordion-item border-b border-deep-evergreen/10 ${openAccordions["scientific"] ? "active" : ""}`}>
                <button
                  className="flex justify-between items-center w-full py-4 text-left group"
                  onClick={() => toggleAccordion("scientific")}
                  aria-expanded={!!openAccordions["scientific"]}
                  aria-controls="accordion-content-scientific"
                >
                  <span className="text-xl font-headline font-semibold text-deep-evergreen group-hover:text-clay-gold transition-colors">Scientific Integrity</span>
                  <span className={`material-symbols-outlined text-clay-gold transition-transform duration-300 ${openAccordions["scientific"] ? "rotate-180" : ""}`}>expand_more</span>
                </button>
                <div id="accordion-content-scientific" className={`accordion-content ${openAccordions["scientific"] ? "max-h-96 py-4" : ""}`}>'''
)


# Second group of accordions
content = content.replace(
'''                <div className="accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group cursor-pointer transition-all hover:bg-white/10" tabIndex={0}>
                  <div className="flex items-center gap-6">
                    <span className="material-symbols-outlined text-clay-gold">menu_book</span>
                    <span className="text-white font-bold text-lg">Standardized Recordkeeping</span>
                  </div>
                  <div className="accordion-content text-white/60 text-sm pl-12 mt-4">''',
'''                <div className={`accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group transition-all ${openAccordions["recordkeeping"] ? "bg-white/10" : "hover:bg-white/10"}`}>
                  <button
                    className="flex items-center gap-6 w-full text-left"
                    onClick={() => toggleAccordion("recordkeeping")}
                    aria-expanded={!!openAccordions["recordkeeping"]}
                    aria-controls="accordion-content-recordkeeping"
                  >
                    <span className="material-symbols-outlined text-clay-gold">menu_book</span>
                    <span className="text-white font-bold text-lg">Standardized Recordkeeping</span>
                  </button>
                  <div id="accordion-content-recordkeeping" className={`accordion-content text-white/60 text-sm pl-12 mt-4 ${openAccordions["recordkeeping"] ? "max-h-96 py-4" : ""}`}>'''
)

content = content.replace(
'''                <div className="accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group cursor-pointer transition-all hover:bg-white/10" tabIndex={0}>
                  <div className="flex items-center gap-6">
                    <span className="material-symbols-outlined text-clay-gold">science</span>
                    <span className="text-white font-bold text-lg">Soil Fertility Management</span>
                  </div>
                  <div className="accordion-content text-white/60 text-sm pl-12 mt-4">''',
'''                <div className={`accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group transition-all ${openAccordions["fertility"] ? "bg-white/10" : "hover:bg-white/10"}`}>
                  <button
                    className="flex items-center gap-6 w-full text-left"
                    onClick={() => toggleAccordion("fertility")}
                    aria-expanded={!!openAccordions["fertility"]}
                    aria-controls="accordion-content-fertility"
                  >
                    <span className="material-symbols-outlined text-clay-gold">science</span>
                    <span className="text-white font-bold text-lg">Soil Fertility Management</span>
                  </button>
                  <div id="accordion-content-fertility" className={`accordion-content text-white/60 text-sm pl-12 mt-4 ${openAccordions["fertility"] ? "max-h-96 py-4" : ""}`}>'''
)

content = content.replace(
'''                <div className="accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group cursor-pointer transition-all hover:bg-white/10" tabIndex={0}>
                  <div className="flex items-center gap-6">
                    <span className="material-symbols-outlined text-clay-gold">fact_check</span>
                    <span className="text-white font-bold text-lg">Audit Preparedness Protocols</span>
                  </div>
                  <div className="accordion-content text-white/60 text-sm pl-12 mt-4">''',
'''                <div className={`accordion-item bg-white/5 rounded-lg border border-white/10 p-6 group transition-all ${openAccordions["audit"] ? "bg-white/10" : "hover:bg-white/10"}`}>
                  <button
                    className="flex items-center gap-6 w-full text-left"
                    onClick={() => toggleAccordion("audit")}
                    aria-expanded={!!openAccordions["audit"]}
                    aria-controls="accordion-content-audit"
                  >
                    <span className="material-symbols-outlined text-clay-gold">fact_check</span>
                    <span className="text-white font-bold text-lg">Audit Preparedness Protocols</span>
                  </button>
                  <div id="accordion-content-audit" className={`accordion-content text-white/60 text-sm pl-12 mt-4 ${openAccordions["audit"] ? "max-h-96 py-4" : ""}`}>'''
)


with open('src/pages/SAS.jsx', 'w') as f:
    f.write(content)
