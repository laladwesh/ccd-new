import ResourceHubPage from "../../components/sections/ResourceHubPage";
import { getStudentsPage } from "../../lib/content";

export const metadata = {
  title: "For Students - CCD, IIT Guwahati",
  description:
    "Discover a comprehensive resource hub for students at IIT Guwahati's Career Development Centre (CCD). Access tools, policies, portal links, and FAQs all in one place for streamlined student-company interactions. Contact us at placement@iitg.ac.in for further assistance.",
};

export default function StudentsPage() {
  return <ResourceHubPage content={getStudentsPage()} />;
}
