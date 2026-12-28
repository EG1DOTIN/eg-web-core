import React from 'react';
import {
  BarChart,
  BlogList,
  Button,
  ContactForm,
  Container,
  Footer,
  Header,
  Histogram,
  ImageSlider,
  LineChart,
  PageHeader,
  PieChart,
  ProductGrid,
  ScatterPlot,
  Section,
  Sparkline,
  StatCard,
  TotemTicker,
  UpdatesTimeline,
} from '../../index';
import { LIB_VERSION } from '../data/portalData';
import { EXAMPLE_BLOG_POSTS, EXAMPLE_PRODUCTS, EXAMPLE_UPDATES } from '../data/demoStoreData';

export interface AcmeDemoStoreProps {
  onExit: () => void;
}

export const AcmeDemoStore: React.FC<AcmeDemoStoreProps> = ({ onExit }) => (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    {/* Persistent Return Bar */}
    <div
      style={{
        background: 'linear-gradient(90deg, #1e1b4b 0%, #064e3b 100%)',
        color: '#ffffff',
        padding: '10px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        fontSize: '13px',
        fontWeight: 600,
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        position: 'sticky',
        top: 0,
        zIndex: 9999,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '16px' }}>⚡</span>
        <span>
          <strong>SAMPLE APPLICATION</strong> — Demonstrating an illustrative sample app (<strong>Acme Demo Store</strong>) built with <strong>EGWebCore Library</strong>.
        </span>
      </div>

      <Button
        variant="primary"
        size="sm"
        onClick={onExit}
        style={{
          background: '#10b981',
          color: '#ffffff',
          border: 'none',
          fontWeight: 800,
          boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
        }}
      >
        ← Back to EGWebCore Library
      </Button>
    </div>

    {/* Consumer Web App Header */}
    <Header
      preset="custom"
      brandLogo={
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '20px',
            }}
          >
            🛍️
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontWeight: 800,
                fontSize: '19px',
                letterSpacing: '-0.3px',
                color: 'var(--eg-text-primary, #0f172a)',
              }}
            >
              Acme <span style={{ color: '#10b981' }}>Demo Store</span>
            </span>
            <span
              style={{
                fontSize: '11px',
                color: 'var(--eg-text-muted, #94a3b8)',
                fontWeight: 600,
                letterSpacing: '0.4px',
              }}
            >
              Sample E-Commerce & Catalog Application
            </span>
          </div>
        </div>
      }
      brandUrl="#"
      containerMaxWidth="var(--eg-container-wide, min(1680px, 96%))"
      containerPadding="0 clamp(16px, 2.5vw, 32px)"
      showForkRibbon={false}
      showThemeToggle={true}
      showNotificationBell={true}
      showCacheBuster={true}
      navLinks={[
        { label: 'DEMO PRODUCTS', href: '#products', active: true },
        { label: 'ANALYTICS', href: '#analytics' },
        { label: 'SAMPLE POSTS', href: '#insights' },
        { label: 'CHANGELOG', href: '#releases' },
        { label: 'SAMPLE CONTACT', href: '#contact' },
      ]}
      quickAction={
        <Button variant="outline" size="sm" onClick={onExit}>
          ← Exit Demo
        </Button>
      }
    />

    <Container wide style={{ flex: 1, paddingBottom: '60px' }}>
      {/* Consumer Hero Slider */}
      <div style={{ marginTop: '20px' }}>
        <ImageSlider />
      </div>

      {/* Consumer News Ticker */}
      <TotemTicker
        items={[
          {
            id: '1',
            title: `Acme Demo Store v${LIB_VERSION} Active`,
            description: 'Illustrative sample demonstration showcasing EGWebCore layout, charts, DataGrid, and UI primitives.',
          },
          {
            id: '2',
            title: 'Demonstration Notice',
            description: 'All products, blog posts, and contact forms on this page are non-real sample mockups.',
          },
        ]}
      />

      {/* Consumer Products Section */}
      <Section id="products">
        <PageHeader
          badge="Demo Catalog"
          title="Sample Products Showcase"
          subtitle="Illustrating how ProductGrid and ProductCard look in an e-commerce or product catalog web app."
        />
        <ProductGrid products={EXAMPLE_PRODUCTS} />
      </Section>

      {/* Consumer Store Analytics & Mock Graphs Section */}
      <Section id="analytics">
        <PageHeader
          badge="Live Mock Analytics"
          title="Store Telemetry & Sales Insights"
          subtitle="Sample e-commerce dashboard built with EGWebCore StatCard, Sparkline, BarChart, LineChart, PieChart, Histogram, and ScatterPlot using mock store data."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
            marginBottom: '20px',
          }}
        >
          <StatCard
            title="Monthly Store Revenue"
            value="$48,240"
            subtitle="Mock 12-week gross sales"
            trend={{ value: '+14.8%', direction: 'up' }}
            sparkline={
              <Sparkline
                data={[28, 31, 30, 35, 39, 38, 42, 44, 41, 46, 47, 48]}
                variant="area"
                width="100%"
                height={36}
                showMinMaxDots
              />
            }
          />
          <StatCard
            title="Orders Fulfilled"
            value={1428}
            subtitle="Across 4 product categories"
            trend={{ value: '+9.2%', direction: 'up' }}
            sparkline={
              <Sparkline
                data={[92, 104, 98, 112, 118, 125, 121, 134, 130, 141, 138, 149]}
                variant="bar"
                width="100%"
                height={36}
                color="var(--eg-color-sky, #38bdf8)"
              />
            }
          />
          <StatCard
            title="Avg. Order Value"
            value="$64.50"
            subtitle="Sample basket benchmark"
            trend={{ value: '+3.1%', direction: 'up' }}
            sparkline={
              <Sparkline
                data={[58, 60, 59, 61, 63, 62, 64, 63, 65, 64, 66, 65]}
                variant="line"
                width="100%"
                height={36}
                color="var(--eg-color-amber, #f59e0b)"
              />
            }
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '20px',
          }}
        >
          <BarChart
            title="Monthly Orders by Category"
            subtitle="Mock unit volume across storefront lines"
            variant="stacked"
            exportable
            exportFileName="acme-orders-by-category"
            xAxisLabel="Month"
            yAxisLabel="Orders"
            data={[
              { label: 'Jul', widgets: 140, apparel: 95, gadgets: 62 },
              { label: 'Aug', widgets: 165, apparel: 110, gadgets: 74 },
              { label: 'Sep', widgets: 190, apparel: 125, gadgets: 88 },
              { label: 'Oct', widgets: 215, apparel: 142, gadgets: 105 },
              { label: 'Nov', widgets: 248, apparel: 168, gadgets: 124 },
              { label: 'Dec', widgets: 280, apparel: 192, gadgets: 148 },
            ]}
            series={[
              { key: 'widgets', label: 'Widgets' },
              { key: 'apparel', label: 'Apparel' },
              { key: 'gadgets', label: 'Gadgets' },
            ]}
          />

          <LineChart
            title="Weekly Storefront Visits vs. Checkouts"
            subtitle="Mock visitor funnel with 2,500 daily target"
            showArea
            exportable
            exportFileName="acme-store-traffic"
            referenceLines={[{ value: 2500, label: 'Target (2.5K)' }]}
            data={[
              { label: 'Mon', visits: 1950, checkouts: 410 },
              { label: 'Tue', visits: 2240, checkouts: 485 },
              { label: 'Wed', visits: 2580, checkouts: 560 },
              { label: 'Thu', visits: 2490, checkouts: 520 },
              { label: 'Fri', visits: 2980, checkouts: 675 },
              { label: 'Sat', visits: 3210, checkouts: 730 },
              { label: 'Sun', visits: 2890, checkouts: 640 },
            ]}
            series={[
              { key: 'visits', label: 'Store Visits' },
              { key: 'checkouts', label: 'Checkouts', dashed: true },
            ]}
          />

          <PieChart
            title="Revenue Share by Product Line"
            subtitle="Mock category revenue breakdown"
            variant="donut"
            centerValue="$48.2K"
            centerLabel="Gross Sales"
            exportable
            exportFileName="acme-revenue-share"
            valueFormatter={(v) => `$${v.toLocaleString()}`}
            data={[
              { label: 'Hardware Gadgets', value: 21400 },
              { label: 'Developer Widgets', value: 14800 },
              { label: 'Apparel & Merch', value: 8240 },
              { label: 'Accessories', value: 3800 },
            ]}
          />

          <Histogram
            title="Order Basket Value Distribution ($)"
            subtitle="Mock checkout totals with Mean & Median markers"
            bins={7}
            showMean
            showMedian
            xAxisLabel="Basket Total ($)"
            yAxisLabel="Orders"
            valueFormatter={(v) => `$${Math.round(v)}`}
            data={[
              18, 22, 25, 29, 34, 38, 42, 45, 49, 52, 54, 58, 62, 65,
              68, 72, 75, 79, 84, 88, 95, 104, 118, 129, 142,
            ]}
          />

          <ScatterPlot
            title="Product Price vs. Monthly Units Sold"
            subtitle="Mock SKU performance with review count bubble sizing & trendline"
            showTrendline
            xAxisLabel="Price ($)"
            yAxisLabel="Units Sold"
            xFormatter={(v) => `$${v}`}
            data={[
              { x: 19, y: 240, z: 185, group: 'Widgets', label: 'Mini Cable Clip' },
              { x: 29, y: 195, z: 140, group: 'Apparel', label: 'Demo T-Shirt' },
              { x: 49, y: 160, z: 120, group: 'Widgets', label: 'Acme Widget A' },
              { x: 65, y: 132, z: 95, group: 'Apparel', label: 'Dev Hoodie' },
              { x: 89, y: 110, z: 160, group: 'Gadgets', label: 'USB-C Hub' },
              { x: 129, y: 78, z: 115, group: 'Gadgets', label: 'Test Gadget Pro' },
              { x: 169, y: 52, z: 85, group: 'Gadgets', label: 'Dock Station' },
            ]}
          />
        </div>
      </Section>

      {/* Consumer Blog / Insights Section */}
      <Section id="insights">
        <PageHeader
          badge="Sample Articles"
          title="Demo Blog & Guides"
          subtitle="Illustrating how BlogList and MarkdownViewer render in a documentation or content portal."
        />
        <BlogList posts={EXAMPLE_BLOG_POSTS} />
      </Section>

      {/* Consumer Updates Timeline */}
      <Section id="releases">
        <PageHeader
          badge="Changelog"
          title="Sample Release Timeline"
          subtitle="Illustrating how UpdatesTimeline renders version badges, release dates, and highlight bullet points."
        />
        <UpdatesTimeline updates={EXAMPLE_UPDATES} />
      </Section>

      {/* Consumer Contact Form */}
      <Section id="contact">
        <PageHeader
          badge="Sample Form"
          title="Demo Contact Inquiry"
          subtitle="A sample contact form demonstrating math CAPTCHA, form validation, and feedback states."
        />
        <ContactForm
          title="Send a Sample Message (Demo)"
          subtitle="This is a demonstration form. Submissions will log to your browser console without storing data."
          requireContactNumber={false}
          enableCaptcha={true}
          onSubmit={async (payload) => {
            console.log('Sample Demo Contact Inquiry:', payload);
            return {
              success: true,
              message: 'Thank you! Your sample message has been received in the demo environment.',
            };
          }}
          channels={[
            {
              id: 'email',
              label: 'Sample Desk',
              value: 'demo@example.com',
              href: 'mailto:demo@example.com',
            },
            {
              id: 'docs',
              label: 'Sample Help',
              value: 'help.example.com',
              href: '#',
            },
          ]}
        />
      </Section>
    </Container>

    {/* Consumer Web App Footer */}
    <Footer
      preset="custom"
      containerMaxWidth="var(--eg-container-wide, min(1680px, 96%))"
      containerPadding="0 clamp(16px, 2.5vw, 32px)"
      brandLogo={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '22px' }}>🛍️</span>
          <span style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
            Acme <span style={{ color: '#10b981' }}>Demo Store</span>
          </span>
        </div>
      }
      brandSubtitle="Sample Demo Application"
      aboutText="Acme Demo Store is an illustrative demonstration application built with EGWebCore Library to show reusable components, theming, and layout primitives."
      copyrightText="© 2026 Acme Demo Store (Illustrative Example). Powered by EGWebCore."
      developedByText="Return to EGWebCore Library Portal"
      developedByUrl="#"
      onNavigate={onExit}
      sections={[
        {
          title: 'Sample Products',
          links: [
            { label: 'Acme Demo Widget A', href: '#products' },
            { label: 'Acme Sample T-Shirt', href: '#products' },
            { label: 'Acme Test Gadget Pro', href: '#products' },
            { label: 'Store Analytics', href: '#analytics' },
          ],
        },
        {
          title: 'Sample Resources',
          links: [
            { label: 'Welcome to Acme Demo Store', href: '#insights' },
            { label: 'Customizing Components Guide', href: '#insights' },
            { label: 'Sample Release Timeline', href: '#releases' },
          ],
        },
      ]}
    />
  </div>
);
