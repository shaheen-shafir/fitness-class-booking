import {Link} from  "react-router-dom";

function NotFound(){
    return(
        <section className="pageSection">
            <h1>Page Not Found</h1>
            <p>sorry we coud not find that page.</p>
            <Link to="/">Go Back Home</Link>
        </section>
    );
}
 export default NotFound;