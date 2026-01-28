import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.comment.deleteMany()
  await prisma.task.deleteMany()

  // Phase 1: Initial Due Diligence & Document Gathering
  await prisma.task.createMany({
    data: [
      {
        taskId: 'task-1',
        title: 'Verify Sender Email & Domain Authenticity',
        responsible: 'IT Security / Compliance',
        deadline: '28 Jan, 10:00 AM',
        phase: 'phase1',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-2',
        title: 'Request Full Company Registration Documents',
        responsible: 'Legal / Compliance',
        deadline: '28 Jan, 12:00 PM',
        phase: 'phase1',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-3',
        title: 'Obtain Official Saudi Aramco Contact Directory',
        responsible: 'Business Development',
        deadline: '28 Jan, 2:00 PM',
        phase: 'phase1',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-4',
        title: 'Confirm Aramco Tender/RFQ Reference Number',
        responsible: 'Procurement',
        deadline: '28 Jan, 4:00 PM',
        phase: 'phase1',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-5',
        title: 'Check OFAC, UN, EU Sanctions Lists',
        responsible: 'Compliance / Legal',
        deadline: '28 Jan, 5:00 PM',
        phase: 'phase1',
        priority: 'CRITICAL',
        isCompleted: false
      },

      // Phase 2: Preliminary Verification & Risk Assessment
      {
        taskId: 'task-6',
        title: 'Cross-Check Business Registration (UK, Nigeria, etc.)',
        responsible: 'Legal / Due Diligence',
        deadline: '29 Jan, 10:00 AM',
        phase: 'phase2',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-7',
        title: 'Verify Physical Office Address',
        responsible: 'Operations / Security',
        deadline: '29 Jan, 12:00 PM',
        phase: 'phase2',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-8',
        title: 'Background Check on Key Individuals',
        responsible: 'HR / Security',
        deadline: '29 Jan, 2:00 PM',
        phase: 'phase2',
        priority: 'MEDIUM',
        isCompleted: false
      },
      {
        taskId: 'task-9',
        title: 'Review Website, Social Media & Online Presence',
        responsible: 'Marketing / IT',
        deadline: '29 Jan, 4:00 PM',
        phase: 'phase2',
        priority: 'MEDIUM',
        isCompleted: false
      },
      {
        taskId: 'task-10',
        title: 'Check for Scam Reports & Fraud Databases',
        responsible: 'Compliance / Security',
        deadline: '29 Jan, 5:00 PM',
        phase: 'phase2',
        priority: 'HIGH',
        isCompleted: false
      },

      // Phase 3: Financial & Legal Deep-Dive
      {
        taskId: 'task-11',
        title: 'Request Audited Financial Statements (Last 3 Years)',
        responsible: 'Finance',
        deadline: '30 Jan, 10:00 AM',
        phase: 'phase3',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-12',
        title: 'Verify Bank Account Details (Request SWIFT/IBAN Confirmation)',
        responsible: 'Finance / Treasury',
        deadline: '30 Jan, 12:00 PM',
        phase: 'phase3',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-13',
        title: 'Request Trade References & Past Client List',
        responsible: 'Procurement',
        deadline: '30 Jan, 2:00 PM',
        phase: 'phase3',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-14',
        title: 'Legal Review of Contract Terms & Conditions',
        responsible: 'Legal',
        deadline: '30 Jan, 4:00 PM',
        phase: 'phase3',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-15',
        title: 'Assess Insurance & Liability Coverage',
        responsible: 'Risk Management',
        deadline: '30 Jan, 5:00 PM',
        phase: 'phase3',
        priority: 'MEDIUM',
        isCompleted: false
      },

      // Phase 4: Technical & Operational Verification
      {
        taskId: 'task-16',
        title: 'Inspect Storage Facility (If Applicable)',
        responsible: 'Operations / QA',
        deadline: '31 Jan, 10:00 AM',
        phase: 'phase4',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-17',
        title: 'Verify Product Specifications & Quality Certificates',
        responsible: 'QA / Technical',
        deadline: '31 Jan, 12:00 PM',
        phase: 'phase4',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-18',
        title: 'Confirm Logistics & Shipping Arrangements',
        responsible: 'Logistics',
        deadline: '31 Jan, 2:00 PM',
        phase: 'phase4',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-19',
        title: 'Third-Party Inspection Report (SGS, Intertek, etc.)',
        responsible: 'QA / Procurement',
        deadline: '31 Jan, 4:00 PM',
        phase: 'phase4',
        priority: 'CRITICAL',
        isCompleted: false
      },

      // Phase 5: Final Compliance & Documentation Preparation
      {
        taskId: 'task-20',
        title: 'Anti-Money Laundering (AML) Review',
        responsible: 'Compliance',
        deadline: '1 Feb, 10:00 AM',
        phase: 'phase5',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-21',
        title: 'Final Approval from Legal, Finance & Compliance',
        responsible: 'Executive Team',
        deadline: '1 Feb, 2:00 PM',
        phase: 'phase5',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-22',
        title: 'Prepare Risk Mitigation & Contingency Plan',
        responsible: 'Risk Management',
        deadline: '2 Feb, 10:00 AM',
        phase: 'phase5',
        priority: 'HIGH',
        isCompleted: false
      },

      // Phase 6: Submission & Post-Submission Follow-Up
      {
        taskId: 'task-23',
        title: 'Submit Final Decision & Recommendations',
        responsible: 'Executive Team',
        deadline: 'TBD',
        phase: 'phase6',
        priority: 'CRITICAL',
        isCompleted: false
      }
    ]
  })

  console.log('✅ Database seeded successfully with 23 tasks!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
