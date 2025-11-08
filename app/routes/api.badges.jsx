// switched from deprecated json helper to standard Response
// import { authenticate } from "../shopify.server";
import { TrustBadge } from "../models/trustbadge";
import { connect } from "../db.server";

export const loader = async () => {
  // const { session } = await authenticate.admin(request);
  // const shop = session.shop;
  await connect();

  const doc = await TrustBadge.findOne({ shop: 'helixo-dev-abhinav.myshopify.com' });

  return new Response(JSON.stringify({ selectedBadges: doc?.selectedBadges || [] }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};
