const Section = ({ title, children }) => (
    <section className="mb-12 scroll-mt-20">
        <h2 className="text-2xl font-bold text-yellow-500 mb-6">{title}</h2>
        {children}
    </section>
);

const IndianaDepartmentOfHealth = () => {
    return (
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "2rem 1rem", paddingTop: "5rem" }}>
            <header className="mb-8 text-center">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                    Indiana Department of Health
                </h1>
                <h2 className="text-2xl font-bold text-gray-300 mt-2">
                    Making Indiana health data easier to find, read and use
                </h2>
            </header>

            <div
                style={{
                    display: "flex",
                    gap: "2rem",
                    alignItems: "flex-start",
                }}
            >
                <aside className="md:sticky md:top-20" style={{ flex: "1 1 250px", minWidth: 200 }}>
                    <img
                        src="/Portfolio/idoh.webp"
                        alt="Indiana Department of Health"
                        className="rounded-lg mb-4 w-full object-cover"
                    />
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-gray-300 mb-1">Project Type</h3>
                        <p className="text-gray-300">Data Visualization</p>
                    </div>
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-gray-300 mb-1">Location</h3>
                        <p className="text-gray-300">Remote (Bloomington, IN)</p>
                    </div>
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-gray-300 mb-1">Date</h3>
                        <p className="text-gray-300">August - December (2026)</p>
                    </div>
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-gray-300 mb-1">Role</h3>
                        <p className="text-gray-300">Data Visualization / Business Intelligence Intern</p>
                    </div>
                </aside>

                <main style={{ flex: "1 1 700px" }}>
                    <Section title="Project Overview">
                        <div className="mb-8">
                            <h3 className="font-bold text-gray-300 mb-2">Problem Statement</h3>
                            <p className="text-gray-300">
                                Indiana&apos;s health data is only useful if people can find it, read it and act on it. In Fall 2026, IDOH faced two related problems.
                            </p>
                            <p className="text-gray-300 mt-3 ml-8">
                                <strong>Existing dashboards had usability and accessibility gaps.</strong> Our reviews found layouts that pulled focus from key points, information overload, and color and text sizing problems.
                            </p>
                            <p className="text-gray-300 mt-3 ml-8">
                                <strong>Oral health data was spread across separate sources.</strong> Medicaid provider, workforce, survey, fluoridation and outreach data had no unified view, and patients needed a simple way to find dentists who accept Medicaid.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-bold text-gray-300 mb-2">Team and Assignment</h3>
                            <p className="text-gray-300">
                                I joined through Indiana University&apos;s Serve IT program. Unlike a typical Serve IT team project, we worked directly with IDOH in an internship-style model, with individual assignments, a shared group project and an agency supervisor.
                            </p>
                            <p className="text-gray-300 mt-3">
                                As a group, we were asked to review IDOH dashboards and build an oral health dashboard. The oral health work was split four ways:
                            </p>
                            <ul className="list-disc list-inside text-gray-300 mt-3 space-y-2 ml-8">
                                <li><strong>Nolan (me):</strong> Medicaid provider data, including ZIP code and specialty search and mapping</li>
                                <li><strong>Grace:</strong> Bowen Center workforce data, including county maps and provider shortages</li>
                                <li><strong>Matina:</strong> BRFSS and PRAMS survey data, including adult and pregnancy-related oral health</li>
                                <li><strong>Berkley:</strong> Oral health metrics, water fluoridation and Give Kids a Smile</li>
                            </ul>
                            <p className="text-gray-300 mt-3">
                                Individual tasks included a Fiscal Dashboard review and ADA accessibility reviews of public-facing dashboards.
                            </p>
                        </div>
                    </Section>

                    <Section title="Client Description">
                        <p className="text-gray-300">
                            The Indiana Department of Health (IDOH) is the state agency responsible for public health in Indiana. IDOH promotes healthy behaviors, prevents disease and responds to public health emergencies. Its vision is for every Hoosier to reach optimal health regardless of where they live, learn, work or play. Agency website: <a href="https://www.in.gov/health/" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">in.gov/health</a>.
                        </p>

                        <div className="mt-6">
                            <h3 className="font-bold text-gray-300 mb-2">Agency Needs</h3>
                            <ul className="text-gray-300 space-y-3 ml-8">
                                <li><strong>Accessibility support:</strong> Evaluate Tableau dashboards and web reports, identify gaps and propose fixes ahead of the compliance deadline.</li>
                                <li><strong>Clearer dashboards:</strong> Improve how information is displayed for the public and for cross-agency stakeholders.</li>
                                <li><strong>A unified oral health view:</strong> Bring several datasets together with a tab for each source.</li>
                                <li><strong>A public provider finder:</strong> Help patients search for Medicaid-accepting dentists by location and specialty.</li>
                            </ul>
                        </div>

                        <div className="mt-6">
                            <h3 className="font-bold text-gray-300 mb-2">Importance</h3>
                            <p className="text-gray-300">
                                State agencies must meet WCAG 2.1 AA under the ADA Title II web rule by April 26, 2027.
                            </p>
                            <p className="text-gray-300 mt-3">
                                Access to dental care is also a real gap. An August 2026 report from the Indiana Community Action Poverty Institute estimates that 63% of Indiana adults visit a dentist each year, compared with about 10% of Medicaid enrollees. In its survey of mostly low-income Hoosiers, 35% of those reporting barriers struggled to find providers who take their insurance.
                            </p>
                        </div>
                    </Section>

                    <Section title="Process and Approach">
                        <div className="mb-8">
                            <h3 className="font-bold text-gray-300 mb-3">1. Fiscal Dashboard Review</h3>
                            <p className="text-gray-300 mb-4">
                                I explored the dashboard as a first-time user and proposed changes that made it cleaner without losing detail.
                            </p>
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left text-gray-300">
                                    <thead>
                                        <tr className="border-b border-gray-600">
                                            <th className="py-2 pr-4 font-bold">Observation</th>
                                            <th className="py-2 pr-4 font-bold">Recommendation</th>
                                            <th className="py-2 font-bold">Reason</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-gray-700">
                                            <td className="py-3 pr-4 align-top">Numbers on every bar created clutter</td>
                                            <td className="py-3 pr-4 align-top">Move exact values to tooltips</td>
                                            <td className="py-3 align-top">Keeps precision while showing the trend</td>
                                        </tr>
                                        <tr className="border-b border-gray-700">
                                            <td className="py-3 pr-4 align-top">Large dollar figures were slow to compare</td>
                                            <td className="py-3 pr-4 align-top">Show consistent units in millions</td>
                                            <td className="py-3 align-top">Easier scanning across tabs</td>
                                        </tr>
                                        <tr className="border-b border-gray-700">
                                            <td className="py-3 pr-4 align-top">The donut chart had no key</td>
                                            <td className="py-3 pr-4 align-top">Add a legend</td>
                                            <td className="py-3 align-top">Colors need meaning</td>
                                        </tr>
                                        <tr className="border-b border-gray-700">
                                            <td className="py-3 pr-4 align-top">Finance acronyms assumed system knowledge</td>
                                            <td className="py-3 pr-4 align-top">Spell them out</td>
                                            <td className="py-3 align-top">Usable by non-finance staff</td>
                                        </tr>
                                        <tr className="border-b border-gray-700">
                                            <td className="py-3 pr-4 align-top">The summary table repeated another tab</td>
                                            <td className="py-3 pr-4 align-top">Remove it or link it to the chart</td>
                                            <td className="py-3 align-top">Keeps the overview focused</td>
                                        </tr>
                                        <tr className="border-b border-gray-700">
                                            <td className="py-3 pr-4 align-top">The date filter reached far earlier than the data</td>
                                            <td className="py-3 pr-4 align-top">Start at July 2021</td>
                                            <td className="py-3 align-top">Avoids misleading users</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3 pr-4 align-top">Dense tables looked flat</td>
                                            <td className="py-3 pr-4 align-top">Add gradient shading</td>
                                            <td className="py-3 align-top">Highs and lows stand out</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="font-bold text-gray-300 mb-3">2. Accessibility and Usability Audit</h3>
                            <p className="text-gray-300">
                                I reviewed public-facing dashboards one by one, noting accessibility barriers and general quality issues. Findings fell into these patterns:
                            </p>
                            <ul className="list-disc list-inside text-gray-300 mt-3 space-y-2 ml-8">
                                <li><strong>Screen reader load:</strong> tooltips repeated definitions, which could be read aloud again and again.</li>
                                <li><strong>Visibility:</strong> map highlights were faint, some text was small despite available space, and a selected filter value was cut off.</li>
                                <li><strong>Keyboard access:</strong> I questioned whether users could reach tooltips by keyboard, especially on graphs that rely on shades of one color.</li>
                                <li><strong>Accuracy and consistency:</strong> typos, repeated labels, redundant legends and inconsistent data labels.</li>
                                <li><strong>Interaction:</strong> linking charts and maps would help users locate a county they see in a ranking.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-bold text-gray-300 mb-3">3. Oral Health Dashboard</h3>
                            <ol className="list-decimal list-inside text-gray-300 space-y-2 ml-8">
                                <li><strong>Kickoff and data access:</strong> learned which datasets existed and what the program needed.</li>
                                <li><strong>Wireframes:</strong> designed the layout, filters, map and table for each data source before development.</li>
                                <li><strong>Early build:</strong> began the build process, which was still in progress when the semester ended.</li>
                                <li><strong>Handoff:</strong> sent the wireframes on to the next phase of the project.</li>
                            </ol>
                        </div>
                    </Section>

                    <Section title="What We Delivered">
                        <p className="text-gray-300">
                            Our deliverable was a set of wireframes for the next phase to build from. Mine plans a public-facing Medicaid dental provider finder around one question: <strong>where can I find a dentist who takes Medicaid?</strong>
                        </p>
                        <ul className="list-disc list-inside text-gray-300 mt-4 space-y-2 ml-8">
                            <li>County, ZIP code and specialty filters</li>
                            <li>A ZIP code map showing the number of dentists, with details on hover</li>
                            <li>A provider table with name, specialty, address, phone, ZIP code and county</li>
                            <li>A source and last-updated note, with a prompt to call and confirm Medicaid acceptance</li>
                            <li>A plan for quarterly data updates, following FSSA guidance</li>
                        </ul>
                    </Section>

                    <Section title="Overall Deliverables">
                        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-8">
                            <li>Fiscal Dashboard review with prioritized observations and recommendations</li>
                            <li>ADA and usability findings for public-facing dashboards</li>
                            <li>Medicaid provider dashboard wireframe, handed off to the next phase</li>
                            <li>Team end-of-semester poster</li>
                        </ul>

                        <h3 className="font-bold text-gray-300 mt-8 mb-2">Medicaid Provider Dashboard: Wireframe</h3>
                        <img
                            src="/Portfolio/wireframe.png"
                            alt="Oral Health Dashboard Wireframe"
                            className="rounded-lg mb-3 mt-4 w-full object-cover"
                        />
                        <p className="text-gray-300 italic">
                            Figure 1. My wireframe for the Medicaid provider finder. Table entries are placeholders, not real provider data.
                        </p>
                    </Section>

                    <Section title="Professional and Technical Skills">
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-gray-300">
                                <thead>
                                    <tr className="border-b border-gray-600">
                                        <th className="py-2 pr-4 font-bold">Area</th>
                                        <th className="py-2 font-bold">Skills and Tools</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-700"><td className="py-3 pr-4 align-top">Visualization</td><td className="py-3 align-top">Tableau dashboard review; map, table, filter and tooltip design</td></tr>
                                    <tr className="border-b border-gray-700"><td className="py-3 pr-4 align-top">Design</td><td className="py-3 align-top">Wireframing, information hierarchy, user-centered design</td></tr>
                                    <tr className="border-b border-gray-700"><td className="py-3 pr-4 align-top">Accessibility</td><td className="py-3 align-top">WCAG 2.1 AA and ADA compliance review, screen reader and keyboard considerations, color and text legibility</td></tr>
                                    <tr className="border-b border-gray-700"><td className="py-3 pr-4 align-top">Data</td><td className="py-3 align-top">Excel, FSSA Medicaid provider data</td></tr>
                                    <tr className="border-b border-gray-700"><td className="py-3 pr-4 align-top">Collaboration</td><td className="py-3 align-top">Client meetings, agency supervisor communication, team coordination, project planning</td></tr>
                                    <tr><td className="py-3 pr-4 align-top">Communication</td><td className="py-3 align-top">Written findings, design recommendations, presentations to supervisor and leadership, poster</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </Section>

                    <Section title="Final Reflection">
                        <p className="text-gray-300">
                            This experience taught me that a dashboard is a product for a specific person. A finance employee, a program lead and a parent looking for a dentist need different levels of detail. I learned to ask what the viewer is trying to do before deciding what to show, and that removing clutter often helps more than adding charts.
                        </p>
                        <p className="text-gray-300 mt-4">
                            My biggest challenge was adjusting to a slower pace. In my courses, assignments and tasks usually run on a weekly cycle: I get clear instructions, submit the work and move on. At IDOH, processes moved more gradually, since data access, reviews and feedback depended on other people and their schedules. I had to get comfortable with work staying open, plan around waiting periods and keep making progress without a new deadline each week. The semester ended while the oral health build was just getting started, so our wireframes became the handoff to the next phase.
                        </p>
                        <p className="text-gray-300 mt-4">
                            That pace also shaped how I communicated. Working individually on a shared product meant alignment could not be assumed, so early wireframes, clear ownership of each data source and a shared timeline helped connect the separate pieces. Working directly with an agency supervisor taught me to explain the reason behind each recommendation, not just the change.
                        </p>
                        <p className="text-gray-300 mt-4">
                            If I continued the project, I would finish the build and test the provider finder with real users, including people who use screen readers or only a keyboard. I would make sure the map never depends on color alone, using a labeled legend and the table as a text alternative. I would also tie each accessibility finding to a specific WCAG criterion and severity rating, so fixes could be prioritized and retested.
                        </p>
                        <p className="text-gray-300 mt-4">
                            The work carried ethical responsibilities too. An outdated listing can cost a patient time and travel, so the source, update date and call-to-confirm note matter. An inaccessible dashboard shuts some residents out of public information, and agency data needs careful handling, with internal material shared only with permission.
                        </p>
                        <p className="text-gray-300 mt-4">
                            Technically, I grew from reviewing dashboards to designing one and starting its build: turning a user need into a wireframe that plans search, mapping and a table in one view.
                        </p>
                    </Section>
                </main>
            </div>
        </div>
    );
};

export default IndianaDepartmentOfHealth;
