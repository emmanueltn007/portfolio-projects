import { useParams } from "react-router";

function JobDetails ({ recruiters }) {
    const { id } = useParams();

    const job = recruiters.find((r) => String(r.job_id) === id);

    if (!job) return <p>Job Not Found</p>

    return (
        <section>
            {job.company_name}
        </section>
    );
}

export default JobDetails