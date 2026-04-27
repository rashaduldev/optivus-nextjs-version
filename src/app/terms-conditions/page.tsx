import { getListPage } from '@/lib/contentParser';
import CallToAction from '@/partials/Call-to-action';
import TermsConditionsClient from './_components/terms-conditions';

const TermsConditionsPage = async () => {
    const termsData = getListPage("terms-conditions/terms-conditions.md");
    const calltoaction = getListPage("sections/call-to-action.md");

    return (
        <>
            <TermsConditionsClient termsContent={termsData.content} />
            <CallToAction data={calltoaction.frontmatter} />
        </>
    );
};

export default TermsConditionsPage;