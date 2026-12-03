import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import {
  careerApplicationPath,
  careerSectionCopy,
  type CareerJob,
  type CareerLocation,
} from "@/content/career";

type CareerJobCardProps = {
  job: CareerJob;
  location: CareerLocation;
};

export function CareerJobCard({ job, location }: CareerJobCardProps) {
  return (
    <div
      className="job-list-col relative z-0 flex items-center justify-between gap-[15px] rounded-[10px] border border-[#efefef] bg-white px-8 py-[22px] transition-all duration-300 hover:border-[#AD5151] hover:bg-[rgba(173,81,81,0.05)] max-[1200px]:px-5 max-[1200px]:py-5 max-[992px]:flex-col max-[992px]:items-start max-[992px]:gap-0 max-[992px]:shadow-[0_39px_50px_0_rgba(74,74,74,0.05)] max-[992px]:hover:bg-transparent"
      data-career="job-card"
    >
      <div className="job-vacancy absolute -top-3.5 left-[35px] rounded-[30px] bg-transparent max-[1200px]:left-5">
        <span className="m-px inline-block rounded-[50px] border border-[#AD5151] bg-[#AD5151] px-[15px] py-1 text-sm font-medium leading-normal text-white max-[768px]:py-0">
          {job.positions} {job.positions === 1 ? careerSectionCopy.position : careerSectionCopy.positions}
        </span>
      </div>

      <div className="job-position w-[32%] max-[992px]:w-full">
        <h3 className="m-0 flex items-center text-[18px] leading-[28.8px] font-normal capitalize text-ink max-[1200px]:text-[16px] max-[1200px]:leading-6 max-[992px]:mt-[30px] max-[992px]:mb-2.5">
          <Image
            alt={job.iconAlt ?? ""}
            className="mr-3.5 size-9 shrink-0 object-contain max-[992px]:min-w-0"
            height={36}
            src={job.icon}
            width={36}
          />
          {job.jobDescription ? (
            <a
              aria-label={`View the ${job.title} job description (PDF)`}
              className="text-ink transition-colors duration-300 hover:text-brand-red focus-visible:text-brand-red"
              href={job.jobDescription}
              rel="noopener noreferrer"
              target="_blank"
            >
              {job.title}
            </a>
          ) : (
            <span>{job.title}</span>
          )}
        </h3>
      </div>

      <div className="job-details-wrap flex w-[68%] items-center justify-end max-[992px]:w-full max-[992px]:flex-col max-[992px]:items-start max-[992px]:justify-start">
        <div className="job-details flex items-center max-[992px]:w-full max-[992px]:flex-col max-[992px]:items-start">
          <div className="job-col max-[992px]:w-full max-[992px]:py-5">
            <h4 className="m-0 font-montreal-medium text-base font-normal leading-6 text-ink">
              {careerSectionCopy.jobDetails[0].label}
            </h4>
            <p className="mt-0 font-montserrat leading-normal text-[#535353]">
              {job.experience}
            </p>
          </div>

          <div className="job-col ml-[30px] border-l border-[#efefef] pl-[30px] max-[1200px]:ml-5 max-[1200px]:pl-5 max-[992px]:ml-0 max-[992px]:w-full max-[992px]:border-t max-[992px]:border-l-0 max-[992px]:py-5 max-[992px]:pl-0">
            <h4 className="m-0 font-montreal-medium text-base font-normal leading-6 text-ink">
              {careerSectionCopy.jobDetails[1].label}
            </h4>
            <p className="mt-0 font-montserrat leading-normal text-[#535353]">
              {job.jobType}
            </p>
          </div>

          <div className="job-col ml-[30px] border-l border-[#efefef] pl-[30px] max-[1200px]:ml-5 max-[1200px]:pl-5 max-[992px]:ml-0 max-[992px]:w-full max-[992px]:border-t max-[992px]:border-l-0 max-[992px]:py-5 max-[992px]:pl-0">
            <h4 className="m-0 font-montreal-medium text-base font-normal leading-6 text-ink">
              {careerSectionCopy.jobDetails[2].label}
            </h4>
            <p className="mt-0 font-montserrat leading-normal text-[#535353]">
              {job.postedOn}
            </p>
          </div>
        </div>

        <div className="apply-btn ml-[63px] max-[1200px]:ml-5 max-[992px]:ml-0 max-[992px]:w-full [&_a]:max-[992px]:w-full [&_a]:max-[992px]:text-center">
          <ButtonLink
            href={careerApplicationPath(job, location)}
            variant="primary"
          >
            {careerSectionCopy.applyNow}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
