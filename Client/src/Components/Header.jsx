export const Header = () => {
    const headerPara = {
        color: "var(--text-muted)",
    }

    const headerHeading = {
        color: "var(--text-color)"
    }

    return (
        <header className='container'>
            <div className="text-center">
                <h1>Create your Custom <span style={headerHeading}>Interview Plan</span></h1>
                <p style={headerPara}>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
            </div>
        </header>
    )
}