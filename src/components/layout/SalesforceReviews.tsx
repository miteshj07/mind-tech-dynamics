import { ArrowRight, Star } from 'lucide-react';
import { SALESFORCE_LISTING_URL } from '@/lib/utils';

// ponytail: rating and count are typed in by hand, Salesforce has no public feed
// for them. Update both when a new review appears on the listing.
const SalesforceReviews = () => (
  <figure className="max-w-3xl mx-auto bg-white rounded-xl border border-brand/30 shadow-sm p-6 md:p-8 text-center">
    <div className="flex justify-center gap-1 mb-2" role="img" aria-label="5 out of 5 stars">
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={22} className="text-brand" fill="currentColor" />)}
    </div>
    <p className="font-semibold text-gray-900 mb-4">5.0 from 2 reviews on Salesforce AgentExchange</p>
    <blockquote className="text-lg text-gray-800">
      "His expertise in Salesforce automation has transformed the way our university operates..."
    </blockquote>
    <figcaption className="mt-3 text-sm text-gray-600">
      Tanya Haggins, President and Founder, Lakewood University
    </figcaption>
    <a
      href={`${SALESFORCE_LISTING_URL}&tab=r`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-brand font-semibold hover:underline inline-flex items-center gap-1 mt-4"
    >
      Read the reviews on Salesforce <ArrowRight size={16} />
    </a>
  </figure>
);

export default SalesforceReviews;
