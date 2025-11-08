import { useFetcher, useLoaderData } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { TrustBadge } from "../models/trustbadge";
import { connect } from "../db.server";
import { useEffect, useState, useRef } from "react";
import {
  Page,
  Card,
  BlockStack,
  Button,
  Text,
  Thumbnail,
  InlineGrid,
  InlineStack,
  Banner,
} from "@shopify/polaris";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  await connect();

  const doc = await TrustBadge.findOne({ shop });

  return new Response(JSON.stringify({ selectedBadges: doc?.selectedBadges || [] }), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};

export async function action({ request }) {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  await connect();

  const formData = await request.formData();
  const badges = formData.getAll("badges");

  await TrustBadge.updateOne(
    { shop },
    { $set: { selectedBadges: badges } },
    { upsert: true }
  );

  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
}

const ALL_BADGES = [
  { key: "VISA", img: "/badges/visa.png", label: "VISA" },
  { key: "MASTERCARD", img: "/badges/mastercard.png", label: "MASTERCARD" },
  { key: "PAYPAL", img: "/badges/paypal.png", label: "PAYPAL" },
  { key: "AMEX", img: "/badges/amex.png", label: "AMERICAN EXPRESS" },
  { key: "GOOGLEPAY", img: "/badges/gpay.png", label: "GOOGLE PAY" },
  { key: "AMAZONPAY", img: "/badges/amazonpay.png", label: "AMAZON PAY" },
];

export default function Index() {
  const { selectedBadges } = useLoaderData();
  const shopify = useAppBridge();
  const fetcher = useFetcher();
  const formRef = useRef(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (fetcher.data?.success) {
      setShowBanner(true);
      if (shopify?.toast) {
        shopify.toast.show("Trust badges saved successfully");
      }
      setTimeout(() => setShowBanner(false), 3000);
    }
  }, [fetcher.data, shopify]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    fetcher.submit(formData, { method: "post", action: "." });
  };

  return (
    <Page title="Trust Badges">
      {showBanner && (
        <Banner status="success" title="Trust badges saved successfully" />
      )}

      <form method="post" onSubmit={handleSubmit} ref={formRef}>
        <Card>
          <BlockStack gap="300">
            <Text as="p" variant="bodyMd">
              Select which trust badges to display in your store.
            </Text>

            <InlineGrid columns={{ xs: 2, sm: 3, md: 3 }} gap="300">
              {ALL_BADGES.map((badge) => {
                const selected = selectedBadges.includes(badge.key);
                return (
                  <label
                    key={badge.key}
                    style={{
                      border: selected
                        ? "2px solid var(--p-color-border-interactive)"
                        : "1px solid var(--p-color-border)",
                      borderRadius: "12px",
                      padding: "12px",
                      cursor: "pointer",
                      textAlign: "center",
                    }}
                  >
                    <Thumbnail source={badge.img} alt={badge.label} size="large" />
                    <input
                      type="checkbox"
                      name="badges"
                      value={badge.key}
                      defaultChecked={selected}
                      style={{ marginTop: "8px" }}
                    />
                    <Text as="span" variant="bodySm">
                      {badge.label}
                    </Text>
                  </label>
                );
              })}
            </InlineGrid>

            <InlineStack align="end" gap="200">
              <Button submit variant="primary">
                Save selection
              </Button>
            </InlineStack>
          </BlockStack>
        </Card>
      </form>
    </Page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};