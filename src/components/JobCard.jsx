import React from "react";

const JobCard = ({ job }) => {
  return (
    <div className={`job-card ${job.featured ? "featured" : ""}`}>
      
      <img src={job.logo} alt={job.company} className="logo" />

      <div className="job-info">
        <div className="top">
          <h4>{job.company}</h4>

          {job.new && <span className="badge new">NEW!</span>}
          {job.featured && <span className="badge featured">FEATURED</span>}
        </div>

        <h3>{job.position}</h3>

        <p className="details">
          {job.postedAt} • {job.contract} • {job.location}
        </p>
      </div>

      <div className="skills">
        {[...job.languages, ...job.tools].map((skill, index) => (
          <span key={index} className="skill">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default JobCard;