export const Footer = () => {
    const footerText = {
        color: "var(--text-color)",
    }

    return (
        <footer className='container mt-4 text-center' style={{height: "100px"}}>
            <div className="d-flex footer-text-custom justify-content-evenly my-3">
                <a href="/">Privacy Policy</a>
                <a href="/">Terms of Service</a>
                <a href="/">Help Center</a>
            </div>
            <div className='footer-text-custom'>
                <span style={footerText}>Made by - </span><a href="https://www.linkedin.com/in/md-abdul-shukoor/" target='_blank' rel="noreferrer">Md. Abdul Shukoor</a>
            </div>
        </footer>
    )
}