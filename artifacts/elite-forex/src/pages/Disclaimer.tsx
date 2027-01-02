import { brand } from "@/data/content";
import LegalPage from "@/components/site/LegalPage";

const sections = [
  {
    title: "Educational Purpose Only",
    body: "All content, courses, strategies, and information provided by Elite Forex Institute are strictly for educational and informational purposes only. We are not a licensed financial advisor, broker, or investment firm.",
  },
  {
    title: "Trading Risk",
    body: "Forex and financial market trading involves substantial risk of loss and is not suitable for all investors. The high degree of leverage available in forex trading can work against you as well as for you. Before deciding to trade forex, you should carefully consider your investment objectives, level of experience, and risk appetite.",
  },
  {
    title: "No Profit Guarantee",
    body: "Elite Forex Institute does not guarantee any specific returns, profits, or trading results. Past performance is not indicative of future results. Individual trading results will vary.",
  },
  {
    title: "No Fund Management",
    body: "Elite Forex Institute does not manage, handle, or accept client funds for trading purposes. We are a purely educational institution.",
  },
  {
    title: "Your Responsibility",
    body: "All trading decisions are made solely by you. You bear full responsibility for any trading activity you undertake. Elite Forex Institute shall not be held liable for any trading losses you incur.",
  },
];

export default function Disclaimer() {
  return <LegalPage title="Risk disclaimer" notice={brand.disclaimer} sections={sections} />;
}
