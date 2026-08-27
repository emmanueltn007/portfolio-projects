function Jobs ({ recruitersList, loading }) {
    
    if (loading) <p>Loading...</p>

    return (
        <section>
            {recruitersList.map((recruiter) => {
                <div key={recruiter.job_id}>
                    <h3>
                        {recruiter.company_name}
                    </h3>
                </div>
            })}
        </section>
    );
}

export default Jobs