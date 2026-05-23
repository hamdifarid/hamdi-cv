export default function HamdiFaridCV() {
    return (
        <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
            <div className="w-full max-w-5xl bg-white shadow-2xl rounded-3xl overflow-hidden grid grid-cols-3">
                {/* Sidebar */}
                <div className="bg-slate-900 text-white p-8 col-span-1">
                    <div className="mb-10">
                        <h1 className="text-4xl font-bold leading-tight">Hamdi Farid</h1>
                        <p className="text-slate-300 mt-2 text-lg">Senior Software Engineer</p>
                    </div>

                    <div className="space-y-8">
                        <section>
                            <h2 className="text-xl font-semibold border-b border-slate-700 pb-2 mb-4">
                                Contact
                            </h2>
                            <div className="space-y-2 text-sm text-slate-300">
                                <p>📧 farid@gmail.com</p>
                                <p>📍 Maharashtra, India</p>
                                <p>💼 LinkedIn / GitHub</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold border-b border-slate-700 pb-2 mb-4">
                                Core Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    'C#',
                                    '.NET Core',
                                    'ASP.NET Core',
                                    'Docker',
                                    'Linux',
                                    'React',
                                    'Angular',
                                    'Node.js',
                                    'Flutter',
                                    'Python',
                                    'MongoDB',
                                    'SQL Server',
                                    'Machine Learning',
                                    'CI/CD',
                                ].map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-slate-800 px-3 py-1 rounded-full text-xs"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold border-b border-slate-700 pb-2 mb-4">
                                Domains
                            </h2>
                            <ul className="space-y-2 text-sm text-slate-300 list-disc ml-5">
                                <li>Banking & Finance</li>
                                <li>Healthcare Technology</li>
                                <li>Building Management Systems</li>
                                <li>Automation & IoT</li>
                                <li>EV Charging Solutions</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold border-b border-slate-700 pb-2 mb-4">
                                Education
                            </h2>
                            <div className="space-y-5 text-sm text-slate-300">
                                <div>
                                    <h3 className="font-semibold text-white">
                                        Master of Engineering
                                    </h3>
                                    <p>Electronics & Telecommunication</p>
                                    <p>Mumbai University</p>
                                    <p>CGPA: 9.39</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-white">
                                        Bachelor of Engineering
                                    </h3>
                                    <p>Electronics & Telecommunication</p>
                                    <p>Mumbai University</p>
                                    <p>CGPA: 6.7</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                {/* Main Content */}
                <div className="col-span-2 p-10">
                    <section className="mb-10">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">
                            Professional Summary
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-base">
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

                    <section className="mb-10">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">
                            Work Experience
                        </h2>

                        <div className="space-y-8">
                            <div className="border-l-4 border-slate-900 pl-6">
                                <div className="flex justify-between items-start flex-wrap gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">
                                            Senior Software Engineer
                                        </h3>
                                        <p className="text-slate-600 font-medium">
                                            CitiusTech Healthcare Technology Pvt. Ltd.
                                        </p>
                                    </div>
                                    <span className="bg-slate-100 px-3 py-1 rounded-full text-sm">
                                        Jun 2025 – Present
                                    </span>
                                </div>

                                <ul className="mt-4 space-y-2 text-gray-700 list-disc ml-5">
                                    <li>
                                        Contributing to enterprise healthcare technology solutions
                                        and scalable backend systems.
                                    </li>
                                    <li>
                                        Working on modern .NET-based architectures and deployment
                                        workflows.
                                    </li>
                                </ul>
                            </div>

                            <div className="border-l-4 border-slate-900 pl-6">
                                <div className="flex justify-between items-start flex-wrap gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">
                                            .NET Developer – Banking Domain
                                        </h3>
                                        <p className="text-slate-600 font-medium">
                                            Celusion Technologies Pvt. Ltd.
                                        </p>
                                    </div>
                                    <span className="bg-slate-100 px-3 py-1 rounded-full text-sm">
                                        Jun 2024 – May 2025
                                    </span>
                                </div>

                                <ul className="mt-4 space-y-2 text-gray-700 list-disc ml-5">
                                    <li>
                                        Delivered deployment services and critical production
                                        support for banking applications.
                                    </li>
                                    <li>
                                        Managed Linux-based ASP.NET Core deployments across
                                        production and UAT environments.
                                    </li>
                                    <li>
                                        Designed and implemented APIs tailored for financial
                                        services and enterprise integrations.
                                    </li>
                                    <li>
                                        Collaborated with international clients across multiple
                                        time zones to resolve production issues and streamline
                                        deployments.
                                    </li>
                                </ul>
                            </div>

                            <div className="border-l-4 border-slate-900 pl-6">
                                <div className="flex justify-between items-start flex-wrap gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">
                                            Software Engineer – R&D Branch
                                        </h3>
                                        <p className="text-slate-600 font-medium">
                                            Xclency Controls
                                        </p>
                                    </div>
                                    <span className="bg-slate-100 px-3 py-1 rounded-full text-sm">
                                        Apr 2022 – Jun 2024
                                    </span>
                                </div>

                                <ul className="mt-4 space-y-2 text-gray-700 list-disc ml-5">
                                    <li>
                                        Integrated Schneider Electric EWS Smart Connector for
                                        seamless communication and data exchange.
                                    </li>
                                    <li>
                                        Configured and optimized EcoStruxure Building Operation
                                        (EBO) systems for building automation.
                                    </li>
                                    <li>
                                        Developed EV charging applications using Flutter with
                                        real-time monitoring capabilities.
                                    </li>
                                    <li>
                                        Conducted machine learning research for image
                                        classification using TensorFlow.
                                    </li>
                                </ul>
                            </div>

                            <div className="border-l-4 border-slate-900 pl-6">
                                <div className="flex justify-between items-start flex-wrap gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">
                                            Full Stack Developer
                                        </h3>
                                        <p className="text-slate-600 font-medium">
                                            Xclency Technology L.L.P
                                        </p>
                                    </div>
                                    <span className="bg-slate-100 px-3 py-1 rounded-full text-sm">
                                        Feb 2020 – Mar 2022
                                    </span>
                                </div>

                                <ul className="mt-4 space-y-2 text-gray-700 list-disc ml-5">
                                    <li>
                                        Developed touchscreen kiosk applications for Linux-based
                                        systems using Electron.js.
                                    </li>
                                    <li>
                                        Built cross-platform mobile applications using Ionic and
                                        Flutter.
                                    </li>
                                    <li>
                                        Developed Greenie-Energy application for energy management
                                        solutions.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">
                            Key Projects
                        </h2>

                        <div className="grid md:grid-cols-2 gap-5">
                            {[
                                {
                                    title: 'EV Charging Application',
                                    desc: 'Built a Flutter-based EV charging application with real-time data processing and seamless user experience.',
                                },
                                {
                                    title: 'Schneider EWS Integration',
                                    desc: 'Integrated Schneider Electric EWS Smart Connector for enterprise-grade building automation systems.',
                                },
                                {
                                    title: 'Greenie-Energy Mobile App',
                                    desc: 'Developed an Ionic-based energy management mobile application.',
                                },
                                {
                                    title: 'Linux Kiosk System',
                                    desc: 'Designed and deployed touchscreen kiosk applications using Electron.js on Linux environments.',
                                },
                            ].map((project) => (
                                <div
                                    key={project.title}
                                    className="bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:shadow-lg transition"
                                >
                                    <h3 className="text-lg font-bold text-slate-800 mb-2">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {project.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
