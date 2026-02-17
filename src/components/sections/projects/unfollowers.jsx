const InstagramUnfollowerChecker = () => {
    return (
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "2rem 1rem", paddingTop: "5rem" }}>
            <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent text-center">
                Instagram Unfollower Checker
            </h1>
            <div
                style={{
                    display: "flex",
                    gap: "2rem",
                    alignItems: "flex-start",
                }}
            >
                {/* Left Side: Project Info */}
                <div style={{ flex: "1 1 250px", minWidth: 200 }}>
                    <img 
                    src="/Portfolio/Instagram.webp" 
                    alt="Instagram Unfollower Checker" 
                    className="rounded-lg mb-4 w-full object-cover"/>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <h3 className="text-xl font-bold text-gray-300">Project Type</h3>
                        <p className="text-gray-300">Python Application - <a href="https://instagram-unfollower-checker-mihz.onrender.com/" className="text-indigo-400 hover:text-indigo-300">Live Demo</a></p>
                    </div>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <h3 className="text-xl font-bold text-gray-300">Location</h3>
                        <p className="text-gray-300">Remote</p>
                    </div>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <h3 className="text-xl font-bold text-gray-300">Date</h3>
                        <p className="text-gray-300">January - February (2026)</p>
                    </div>
                    
            
            
                
                </div>
                {/* Right Side: Description */}
                <div style={{ flex: "1 1 700px" }}>
                    <div style={{ marginBottom: "2rem" }}>
                        <h2 className="font-bold text-gray-300">Problem Statement</h2>
                        <p className="text-gray-300 mt-2">
                            Instagram is a widely used social media platform that allows users to connect and share content. However, users often face the challenge of identifying who has unfollowed them, which can be a tedious and time-consuming process. The Instagram Unfollower Checker was developed to address this issue by providing users with a convenient way to track their followers and identify unfollowers.
                        </p>
                    </div>
                    <div style={{ marginBottom: "2rem" }}>
                        <h2 className="font-bold text-gray-300">Process</h2>
                        <p className="text-gray-300 mt-2"> I developed the Instagram Unfollowers Checker as a Flask-based web application. I began by implementing backend parsing functions using BeautifulSoup to extract follower usernames from anchor tags and isolate following usernames by splitting URL paths from hyperlink references. To efficiently compute non-reciprocal relationships, I used Python set operations to compare followers and following lists and return a sorted list of unfollowers.
                        </p>
                        <p className="text-gray-300 mt-2"> After validating the logic locally, I integrated the functionality into a Flask application with a route that handles both GET and POST requests, enabling users to upload their HTML files through a web interface. I implemented UTF-8 decoding with error handling to ensure robustness across different data exports. </p>
                        <p className="text-gray-300 mt-2">
                           The project was structured using a templates and static directory layout, version-controlled with Git, published to GitHub, and deployed to the cloud using Render with Gunicorn for production serving.
                        </p>
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-300">Final Reflection</h2>
                        <p className="text-gray-300 mt-2">
                            This project strengthened my understanding of full-stack development by combining backend data processing with frontend interaction and cloud deployment. I gained practical experience handling HTTP requests, managing file uploads, and designing efficient data comparison logic using set theory concepts. Debugging deployment issues and configuring dependencies in a production environment reinforced the importance of proper project structure and environment management.
                        </p>
                        <p className="text-gray-300 mt-2">
                            Overall, the experience helped me move beyond writing standalone scripts and toward building and deploying complete, user-facing applications, giving me greater confidence in my ability to develop scalable, real-world software solutions.
                        </p>
                        
                    </div>
                </div>
            </div>
        </div>
    );
}
export default InstagramUnfollowerChecker;