"use client";

import React from "react";

export function ErpArchitectureDiagram() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[rgba(56,189,248,0.28)] bg-[#050816] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs tracking-widest text-[#00E5FF]">
          ARCHITECTURE // QUICKBOOKS ↔ ORCHESTRATION ENGINE ↔ ODOO ERP
        </span>
        <span className="font-mono text-xs text-[#CBD5E1]">
          DRAFT-FIRST SAFEGUARDS
        </span>
      </div>

      <svg
        viewBox="0 0 980 430"
        role="img"
        aria-labelledby="erp-diagram-title erp-diagram-desc"
        className="h-auto w-full min-w-[680px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="erp-diagram-title">
          ERP and Financial Reconciliation Automation Architecture Diagram
        </title>
        <desc id="erp-diagram-desc">
          Bidirectional integration between QuickBooks Online and Odoo ERP via a
          Python and AI Agent Orchestration Engine, plus a bottom reconciliation
          flow from bank statements and delivery documents through a matching
          engine to a verified reconciliation report and exception queue.
        </desc>

        <defs>
          <linearGradient id="erpBlueCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>
          <linearGradient id="erpCyanViolet" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="erpBottomFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>

          <marker
            id="arrowCyanEnd"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#00E5FF" />
          </marker>
          <marker
            id="arrowBlueStart"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#3B82F6" />
          </marker>
          <marker
            id="arrowVioletEnd"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#A855F7" />
          </marker>
        </defs>

        {/* Subtle grid frame */}
        <rect
          x="1"
          y="1"
          width="978"
          height="428"
          rx="14"
          fill="#070C1D"
          stroke="rgba(56, 189, 248, 0.16)"
        />

        {/* ============================================================
            TOP ROW: QUICKBOOKS ONLINE <-> PYTHON ENGINE <-> ODOO ERP
           ============================================================ */}

        {/* Node 1: QuickBooks Online */}
        <g>
          <rect
            x="24"
            y="32"
            width="230"
            height="176"
            rx="14"
            fill="rgba(10, 15, 32, 0.92)"
            stroke="#3B82F6"
            strokeWidth="1.6"
          />
          <rect
            x="24"
            y="32"
            width="230"
            height="34"
            rx="14"
            fill="rgba(59, 130, 246, 0.18)"
          />
          <text
            x="40"
            y="54"
            fill="#93C5FD"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            ACCOUNTING SOURCE
          </text>
          <text
            x="40"
            y="92"
            fill="#F8FAFC"
            fontSize="16"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            QuickBooks Online
          </text>
          <text
            x="40"
            y="120"
            fill="#CBD5E1"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Invoices &amp; Credit Memos
          </text>
          <text
            x="40"
            y="144"
            fill="#CBD5E1"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Payments &amp; Ledgers
          </text>
          <text
            x="40"
            y="168"
            fill="#CBD5E1"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Bank Feeds &amp; Journals
          </text>
        </g>

        {/* Connector 1: QuickBooks <-> Orchestration Engine */}
        <g>
          <line
            x1="262"
            y1="118"
            x2="344"
            y2="118"
            stroke="url(#erpBlueCyan)"
            strokeWidth="2.4"
            markerStart="url(#arrowBlueStart)"
            markerEnd="url(#arrowCyanEnd)"
          />
          <rect
            x="261"
            y="80"
            width="84"
            height="28"
            rx="6"
            fill="rgba(4, 6, 14, 0.94)"
            stroke="rgba(56, 189, 248, 0.35)"
          />
          <text
            x="303"
            y="98"
            textAnchor="middle"
            fill="#00E5FF"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            REST API
          </text>
          <text
            x="303"
            y="140"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="12"
            fontFamily="var(--font-mono), monospace"
          >
            Webhooks
          </text>
        </g>

        {/* Node 2: Python & AI Agent Orchestration Engine (Center Hub) */}
        <g>
          <rect
            x="352"
            y="24"
            width="276"
            height="192"
            rx="14"
            fill="rgba(10, 18, 40, 0.96)"
            stroke="#00E5FF"
            strokeWidth="2"
          />
          <rect
            x="352"
            y="24"
            width="276"
            height="34"
            rx="14"
            fill="rgba(0, 229, 255, 0.16)"
          />
          <text
            x="368"
            y="46"
            fill="#00E5FF"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            CORE AUTOMATION PIPELINE
          </text>
          <text
            x="368"
            y="82"
            fill="#F8FAFC"
            fontSize="16"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            Python &amp; AI Agent Engine
          </text>
          <text
            x="368"
            y="110"
            fill="#E2E8F0"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Document Parsing &amp; Extraction
          </text>
          <text
            x="368"
            y="134"
            fill="#E2E8F0"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Cross-System SQL Validation
          </text>
          <text
            x="368"
            y="158"
            fill="#E2E8F0"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Draft-First Financial Guardrails
          </text>
          <text
            x="368"
            y="182"
            fill="#E2E8F0"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Structured Evidence Logging
          </text>
        </g>

        {/* Connector 2: Orchestration Engine <-> Odoo ERP */}
        <g>
          <line
            x1="636"
            y1="118"
            x2="718"
            y2="118"
            stroke="url(#erpCyanViolet)"
            strokeWidth="2.4"
            markerStart="url(#arrowCyanEnd)"
            markerEnd="url(#arrowVioletEnd)"
          />
          <rect
            x="634"
            y="80"
            width="86"
            height="28"
            rx="6"
            fill="rgba(4, 6, 14, 0.94)"
            stroke="rgba(168, 85, 247, 0.45)"
          />
          <text
            x="677"
            y="98"
            textAnchor="middle"
            fill="#D8B4FE"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-mono), monospace"
          >
            XML-RPC
          </text>
          <text
            x="677"
            y="140"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="12"
            fontFamily="var(--font-mono), monospace"
          >
            REST API
          </text>
        </g>

        {/* Node 3: Odoo ERP */}
        <g>
          <rect
            x="726"
            y="32"
            width="230"
            height="176"
            rx="14"
            fill="rgba(10, 15, 32, 0.92)"
            stroke="#A855F7"
            strokeWidth="1.6"
          />
          <rect
            x="726"
            y="32"
            width="230"
            height="34"
            rx="14"
            fill="rgba(168, 85, 247, 0.2)"
          />
          <text
            x="742"
            y="54"
            fill="#E9D5FF"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            OPERATIONS ERP
          </text>
          <text
            x="742"
            y="92"
            fill="#F8FAFC"
            fontSize="16"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            Odoo ERP
          </text>
          <text
            x="742"
            y="120"
            fill="#CBD5E1"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Sales Orders &amp; Quotations
          </text>
          <text
            x="742"
            y="144"
            fill="#CBD5E1"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Deliveries &amp; Inventory
          </text>
          <text
            x="742"
            y="168"
            fill="#CBD5E1"
            fontSize="13"
            fontFamily="var(--font-sans), sans-serif"
          >
            • Draft Accounting Entries
          </text>
        </g>

        {/* Vertical Sync Link: Core Engine -> Matching & Reconciliation Engine */}
        <line
          x1="490"
          y1="216"
          x2="490"
          y2="274"
          stroke="#00E5FF"
          strokeWidth="2"
          strokeDasharray="5 5"
          markerEnd="url(#arrowCyanEnd)"
        />
        <text
          x="504"
          y="250"
          fill="#7DD3FC"
          fontSize="12"
          fontFamily="var(--font-mono), monospace"
        >
          Normalized Ledger State
        </text>

        {/* ============================================================
            BOTTOM ROW: BANK & DELIVERY DOCS -> MATCHING ENGINE -> REPORT
           ============================================================ */}

        {/* Bottom Node 1: Bank Statements & Delivery Docs */}
        <g>
          <rect
            x="24"
            y="282"
            width="256"
            height="118"
            rx="14"
            fill="rgba(10, 15, 32, 0.92)"
            stroke="rgba(59, 130, 246, 0.7)"
            strokeWidth="1.5"
          />
          <text
            x="40"
            y="310"
            fill="#93C5FD"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            INPUT EVIDENCE
          </text>
          <text
            x="40"
            y="338"
            fill="#F8FAFC"
            fontSize="15"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            Bank Statements &amp;
          </text>
          <text
            x="40"
            y="358"
            fill="#F8FAFC"
            fontSize="15"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            Delivery Documents
          </text>
          <text
            x="40"
            y="382"
            fill="#CBD5E1"
            fontSize="12"
            fontFamily="var(--font-sans), sans-serif"
          >
            Statements, PODs &amp; Remittances
          </text>
        </g>

        {/* Bottom Arrow 1 */}
        <line
          x1="286"
          y1="341"
          x2="344"
          y2="341"
          stroke="url(#erpBottomFlow)"
          strokeWidth="2.4"
          markerEnd="url(#arrowCyanEnd)"
        />

        {/* Bottom Node 2: Matching & Reconciliation Engine */}
        <g>
          <rect
            x="352"
            y="282"
            width="276"
            height="118"
            rx="14"
            fill="rgba(10, 18, 40, 0.96)"
            stroke="#00E5FF"
            strokeWidth="1.8"
          />
          <text
            x="368"
            y="310"
            fill="#00E5FF"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            VERIFICATION STAGE
          </text>
          <text
            x="368"
            y="338"
            fill="#F8FAFC"
            fontSize="15"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            Matching &amp; Reconciliation
          </text>
          <text
            x="368"
            y="358"
            fill="#F8FAFC"
            fontSize="15"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            Engine
          </text>
          <text
            x="368"
            y="382"
            fill="#CBD5E1"
            fontSize="12"
            fontFamily="var(--font-sans), sans-serif"
          >
            Rule checks, amount matching &amp; audit trail
          </text>
        </g>

        {/* Bottom Arrow 2 */}
        <line
          x1="634"
          y1="341"
          x2="692"
          y2="341"
          stroke="url(#erpCyanViolet)"
          strokeWidth="2.4"
          markerEnd="url(#arrowVioletEnd)"
        />

        {/* Bottom Node 3: Verified Reconciliation Report / Exception Queue */}
        <g>
          <rect
            x="700"
            y="282"
            width="256"
            height="118"
            rx="14"
            fill="rgba(10, 15, 32, 0.92)"
            stroke="#A855F7"
            strokeWidth="1.6"
          />
          <text
            x="716"
            y="310"
            fill="#E9D5FF"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            HUMAN-IN-THE-LOOP OUTPUT
          </text>
          <text
            x="716"
            y="338"
            fill="#F8FAFC"
            fontSize="15"
            fontWeight="700"
            fontFamily="var(--font-sans), sans-serif"
          >
            Verified Reconciliation Report
          </text>
          <text
            x="716"
            y="358"
            fill="#FDE68A"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans), sans-serif"
          >
            + Exception Review Queue
          </text>
          <text
            x="716"
            y="382"
            fill="#CBD5E1"
            fontSize="12"
            fontFamily="var(--font-sans), sans-serif"
          >
            Zero unreviewed financial mutations
          </text>
        </g>
      </svg>
    </div>
  );
}
