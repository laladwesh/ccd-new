import ResourceHubPage from "../../components/sections/ResourceHubPage";
import { getRecruitersPage } from "../../lib/content";

export const metadata = {
  title: "For Companies - CCD, IIT Guwahati",
  description:
    "Explore the comprehensive hub tailored for companies at IIT Guwahati's Career Development Centre (CCD). Access tools, policies, portal links, FAQs, and placement reports in one place, facilitating effective company-student interactions. Contact us at placement@iitg.ac.in for further assistance.",
};

export default function RecruitersPage() {
  return <ResourceHubPage content={getRecruitersPage()} />;
}
