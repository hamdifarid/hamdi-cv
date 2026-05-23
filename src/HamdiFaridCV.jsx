export default function HamdiFaridCV() {
    return (
        <div className="min-h-screen bg-slate-100 py-8 print:py-0 print:bg-white flex flex-col items-center gap-8 print:gap-0">
            {/* Page 1 */}
            <div className="w-[210mm] h-[297mm] min-h-[297mm] max-h-[297mm] bg-white shadow-2xl print:shadow-none print:rounded-none rounded-3xl overflow-hidden grid grid-cols-3 mx-auto relative" style={{ pageBreakAfter: 'always' }}>
                {/* Sidebar */}
                <div className="bg-slate-900 text-white p-8 col-span-1 flex flex-col justify-between h-full">
                    <div className="space-y-6">
                        <div className="mb-6">
                            <h1 className="text-3xl font-extrabold tracking-tight text-white leading-tight">Hamdi Farid</h1>
                            <p className="text-indigo-400 text-sm font-semibold mt-1">Senior Software Engineer</p>
                        </div>

                        <section>
                            <h2 className="text-xs font-bold border-b border-slate-700 pb-1.5 mb-3 tracking-wider text-slate-400 uppercase">
                                Contact
                            </h2>
                            <div className="space-y-2.5 text-xs text-slate-300">
                                <p className="flex items-center gap-2">
                                    <span>📧</span>
                                    <a href="mailto:hamdi.yaser.farid@gmail.com" className="hover:text-white transition-colors">
                                        hamdi.yaser.farid@gmail.com
                                    </a>
                                </p>
                                <p className="flex items-start gap-2">
                                    <span className="mt-0.5">📍</span>
                                    <span>Bhiwandi, Thane,<br/>Maharashtra, India</span>
                                </p>
                                <p className="flex items-center gap-2">
                                    <span>💼</span>
                                    <a href="https://www.linkedin.com/in/hamdi-farid-6b8284203/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                        LinkedIn Profile
                                    </a>
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xs font-bold border-b border-slate-700 pb-1.5 mb-3 tracking-wider text-slate-400 uppercase">
                                Core Skills
                            </h2>
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    'C#',
                                    'ASP.NET Core',
                                    '.NET Core',
                                    'Entity Framework',
                                    'Docker',
                                    'Node.js',
                                    'React / Angular',
                                    'Ionic / Cordova',
                                    'Flutter / Dart',
                                    'Python / ML',
                                    'SQL / SQLite / MongoDB',
                                    'VAPT',
                                    'CI/CD',
                                    'Linux',
                                    'EBO / Schneider Smart X'
                                ].map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-slate-800 text-slate-200 px-2 py-0.5 rounded text-[10px] font-medium border border-slate-700/40"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xs font-bold border-b border-slate-700 pb-1.5 mb-3 tracking-wider text-slate-400 uppercase">
                                Domains
                            </h2>
                            <ul className="space-y-1.5 text-xs text-slate-300 list-disc ml-4">
                                <li>Banking & Finance</li>
                                <li>Healthcare Technology</li>
                                <li>Building Management Systems</li>
                                <li>Automation & IoT</li>
                                <li>EV Charging Solutions</li>
                            </ul>
                        </section>
                    </div>
                    
                    <div className="text-[10px] text-slate-500 text-center mt-auto">
                        Hamdi Farid • Page 1 of 2
                    </div>
                </div>

                {/* Main Content */}
                <div className="col-span-2 p-10 flex flex-col justify-between h-full">
                    <div>
                        <section className="mb-6">
                            <h2 className="text-xs font-bold text-slate-400 mb-2 tracking-wider uppercase border-b border-slate-100 pb-1">
                                Professional Summary
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-xs">
                                Software Engineer with 5+ years of experience in full-stack
                                development, Linux deployments, banking applications,
                                healthcare systems, and building automation technologies.
                                Experienced in ASP.NET Core, cloud deployments, production
                                support, Docker, Flutter, APIs, and enterprise-grade software
                                solutions. Proven ability to collaborate with international
                                clients, manage high-priority deployments, and deliver scalable
                                applications under tight deadlines.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xs font-bold text-slate-400 mb-4 tracking-wider uppercase border-b border-slate-100 pb-1">
                                Work Experience
                            </h2>

                            <div className="space-y-4">
                                <div className="relative pl-3 border-l-2 border-indigo-500">
                                    <div className="flex justify-between items-start flex-wrap gap-1">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-900 leading-snug">
                                                Senior Software Engineer
                                            </h3>
                                            <p className="text-[10px] text-indigo-600 font-semibold">
                                                CitiusTech Healthcare Technology Pvt. Ltd.
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[9px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                                Jun 2025 – Present
                                            </span>
                                            <p className="text-[9px] text-slate-400 mt-0.5">Airoli, MH</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-600 mt-1 leading-normal">
                                        Contributing to enterprise healthcare technology solutions and modern scalable .NET backend systems.
                                    </p>
                                </div>

                                <div className="relative pl-3 border-l-2 border-indigo-500">
                                    <div className="flex justify-between items-start flex-wrap gap-1">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-900 leading-snug">
                                                .NET Developer – Banking Domain
                                            </h3>
                                            <p className="text-[10px] text-indigo-600 font-semibold">
                                                Celusion Technologies Pvt. Ltd.
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[9px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                                Jun 2024 – May 2025
                                            </span>
                                            <p className="text-[9px] text-slate-400 mt-0.5">Thane, MH</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-600 mt-1 leading-normal">
                                        Delivered backend updates and critical production deployments for enterprise financial & banking services (ICICI & IFFCO Finance).
                                    </p>
                                </div>

                                <div className="relative pl-3 border-l-2 border-indigo-500">
                                    <div className="flex justify-between items-start flex-wrap gap-1">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-900 leading-snug">
                                                Software Engineer – R&D Branch
                                            </h3>
                                            <p className="text-[10px] text-indigo-600 font-semibold">
                                                Xclency Controls
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[9px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                                Apr 2022 – Jun 2024
                                            </span>
                                            <p className="text-[9px] text-slate-400 mt-0.5">Thane, MH</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-600 mt-1 leading-normal">
                                        Integrated smart connectors (EWS) and configured building automation systems using EcoStruxure Building Operation (EBO).
                                    </p>
                                </div>

                                <div className="relative pl-3 border-l-2 border-indigo-500">
                                    <div className="flex justify-between items-start flex-wrap gap-1">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-900 leading-snug">
                                                Full Stack Developer
                                            </h3>
                                            <p className="text-[10px] text-indigo-600 font-semibold">
                                                Xclency Technology L.L.P
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[9px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                                Feb 2020 – Mar 2022
                                            </span>
                                            <p className="text-[9px] text-slate-400 mt-0.5">Thane, MH</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-600 mt-1 leading-normal">
                                        Developed touchscreen kiosks and mobile energy management applications (Greenie-Energy) using Electron and Ionic.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            {/* Page 2 */}
            <div className="w-[210mm] h-[297mm] min-h-[297mm] max-h-[297mm] bg-white shadow-2xl print:shadow-none print:rounded-none rounded-3xl overflow-hidden grid grid-cols-3 mx-auto relative">
                {/* Sidebar */}
                <div className="bg-slate-900 text-white p-8 col-span-1 flex flex-col justify-between h-full">
                    <div className="space-y-6">
                        <section>
                            <h2 className="text-xs font-bold border-b border-slate-700 pb-1.5 mb-3 tracking-wider text-slate-400 uppercase">
                                Education
                            </h2>
                            <div className="space-y-4 text-xs text-slate-300">
                                <div className="border-l border-slate-700 pl-3 py-0.5 space-y-1">
                                    <h3 className="font-semibold text-white text-xs">
                                        Master of Engineering
                                    </h3>
                                    <p className="text-[10px] text-slate-400">Electronics & Telecommunication</p>
                                    <p className="text-[10px] text-slate-300 font-medium">Vidyalankar Institute of Technology, Mumbai University</p>
                                    <p className="text-[10px] bg-slate-800 text-indigo-300 inline-block px-1.5 py-0.5 rounded mt-1 font-semibold">CGPA: 9.39</p>
                                </div>

                                <div className="border-l border-slate-700 pl-3 py-0.5 space-y-1">
                                    <h3 className="font-semibold text-white text-xs">
                                        Bachelor of Engineering
                                    </h3>
                                    <p className="text-[10px] text-slate-400">Electronics & Telecommunication</p>
                                    <p className="text-[10px] text-slate-300 font-medium">Saboo Siddik College of Engineering, Mumbai University</p>
                                    <p className="text-[10px] bg-slate-800 text-indigo-300 inline-block px-1.5 py-0.5 rounded mt-1 font-semibold">CGPA: 6.7</p>
                                </div>
                            </div>
                        </section>
                    </div>
                    
                    <div className="text-[10px] text-slate-500 text-center mt-auto">
                        Hamdi Farid • Page 2 of 2
                    </div>
                </div>

                {/* Main Content */}
                <div className="col-span-2 p-10 flex flex-col justify-between h-full">
                    <div>
                        <section>
                            <h2 className="text-xs font-bold text-slate-400 mb-3.5 tracking-wider uppercase border-b border-slate-100 pb-1">
                                Key Projects & Technical Achievements
                            </h2>

                            <div className="grid grid-cols-2 gap-3.5">
                                {[
                                    {
                                        title: 'Schneider EWS Connector',
                                        desc: "Successfully integrated Schneider Electric's EWS Smart Connector, enabling seamless communication and data exchange.",
                                    },
                                    {
                                        title: 'Schneider Electric EBO',
                                        desc: 'Tasked in configuring, monitoring, and optimizing building automation systems using Schneider Electric\'s EcoStruxure Building Operation (EBO), including integration with third-party systems.',
                                    },
                                    {
                                        title: 'Flutter App Development',
                                        desc: 'Created a comprehensive electric vehicle (EV) charging application using Flutter, focusing on seamless user experience and real-time data processing.',
                                    },
                                    {
                                        title: 'App Development in Ionic',
                                        desc: 'Developed Greenie-Energy, a mobile application utilizing the Ionic framework, enhancing energy management capabilities.',
                                    },
                                    {
                                        title: 'Kiosk Application Development',
                                        desc: 'Designed and developed a touchscreen kiosk application for Linux-based systems using Electron.js, delivering a user-friendly interface.',
                                    },
                                    {
                                        title: 'Machine Learning Research',
                                        desc: 'Conducted research and development in image classification, implementing both multiple and binary classification models using TensorFlow.',
                                    },
                                    {
                                        title: 'ICICI Banking Support',
                                        desc: 'Provided deployment services and critical updates for ICICI Finance\'s systems, ensuring operational efficiency.',
                                    },
                                    {
                                        title: 'IFFCO Finance APIs',
                                        desc: 'Designed and implemented APIs tailored to the specific needs of IFFCO Finance, enhancing their service delivery.',
                                    },
                                    {
                                        title: 'Linux ASP.NET Deployments',
                                        desc: 'Managed Linux-based deployments for ASP.NET Core projects.',
                                    },
                                    {
                                        title: 'Production & UAT Deployments',
                                        desc: 'Oversaw multiple production and UAT deployments, maintaining high-quality deliverables under tight deadlines.',
                                    },
                                    {
                                        title: 'International Collaboration',
                                        desc: 'Collaborated closely with foreign clients across different time zones, gathering requirements, providing deployment support, and troubleshooting production issues.',
                                    }
                                ].map((project) => (
                                    <div
                                        key={project.title}
                                        className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 hover:shadow-md transition duration-200"
                                    >
                                        <h3 className="text-xs font-bold text-slate-800 mb-0.5">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-600 text-[10px] leading-relaxed">
                                            {project.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
