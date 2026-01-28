import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.comment.deleteMany()
  await prisma.task.deleteMany()

  // Phase 1: Tuesday - Initial Business Meeting
  await prisma.task.createMany({
    data: [
      {
        taskId: 'task-1',
        title: 'Business Meeting — Aramco Deal Discussion',
        responsible: 'All Participants (Mr. Christian, Mr. Emir, Mr. Alwand, Mr. Elie, Ms. Nourjaan, Mr. Chandra, Mr. Tariq Khansaheb, Mr. Girma)',
        deadline: 'Today (Tuesday)',
        phase: 'phase1',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-2',
        title: 'Meeting Summary & Task List Creation',
        responsible: 'Mr. Emir / Mr. Alwand',
        deadline: 'Today (Tuesday) — Same day after meeting',
        phase: 'phase1',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-3',
        title: 'Process Planning & Timeline Coordination',
        responsible: 'Mr. Emir / Mr. Alwand',
        deadline: 'Today (Tuesday) — Same day after meeting',
        phase: 'phase1',
        priority: 'CRITICAL',
        isCompleted: false
      },

      // Phase 2: Wednesday - Document Preparation
      {
        taskId: 'task-4',
        title: 'LOI (Letter of Intent) preparation and provision',
        responsible: 'Ms. Nourjaan',
        deadline: 'Wednesday',
        phase: 'phase2',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-5',
        title: 'Commercial Invoice creation',
        responsible: 'Mr. Christian',
        deadline: 'Wednesday',
        phase: 'phase2',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-6',
        title: 'Bank coordinates provision for BCL processing',
        responsible: 'Mr. Christian',
        deadline: 'Wednesday',
        phase: 'phase2',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-7',
        title: 'UBO (Ultimate Beneficial Owner) Documentation provision',
        responsible: 'Ms. Nourjaan',
        deadline: 'Wednesday',
        phase: 'phase2',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-8',
        title: 'Tank Storage Documentation with insurance confirmation',
        responsible: 'Ms. Nourjaan',
        deadline: 'Wednesday',
        phase: 'phase2',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-9',
        title: '3-Year Financial Statements preparation (special arrangement)',
        responsible: 'Ms. Nourjaan',
        deadline: 'Wednesday — See confidentiality agreement',
        phase: 'phase2',
        priority: 'HIGH',
        isCompleted: false
      },

      // Phase 3: Thursday - Document Finalization
      {
        taskId: 'task-10',
        title: 'BCL (Bank Comfort Letter) issuance initiation',
        responsible: 'Ms. Nourjaan/Mr. Chandra',
        deadline: 'Thursday (dependent on invoice from Mr. Christian)',
        phase: 'phase3',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-11',
        title: 'ATV (Authority to Trade) document preparation and finalization',
        responsible: 'Ms. Nourjaan',
        deadline: 'Thursday',
        phase: 'phase3',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-12',
        title: 'Availability verification with Aramco (Mr. Shah)',
        responsible: 'Mr. Christian',
        deadline: 'Thursday',
        phase: 'phase3',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-13',
        title: 'Price negotiation for long-term arrangement',
        responsible: 'Mr. Alwand and Ms. Nourjaan',
        deadline: 'Thursday (ongoing)',
        phase: 'phase3',
        priority: 'MEDIUM',
        isCompleted: false
      },

      // Phase 4: Friday - Quality Check & Final Review
      {
        taskId: 'task-14',
        title: 'Quality check of all documents (LOI, BCL, ATV, UBO, Tank Storage)',
        responsible: 'Mr. Elie/Ms. Nourjaan',
        deadline: 'Friday',
        phase: 'phase4',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-15',
        title: 'Availability confirmation with Aramco (via Mr. Shah)',
        responsible: 'Mr. Christian',
        deadline: 'Friday',
        phase: 'phase4',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-16',
        title: 'Final document review and compilation',
        responsible: 'All Parties',
        deadline: 'Friday',
        phase: 'phase4',
        priority: 'CRITICAL',
        isCompleted: false
      },

      // Phase 5: Submission Readiness
      {
        taskId: 'task-17',
        title: 'Document package submission via Aramco Portal',
        responsible: 'Mr. Christian (Portal Access)',
        deadline: 'Upon completion of all documents',
        phase: 'phase5',
        priority: 'CRITICAL',
        isCompleted: false
      },
      {
        taskId: 'task-18',
        title: 'Submission confirmation communication to all parties',
        responsible: 'Mr. Alwand / Mr. Emir (Main Coordinators)',
        deadline: 'Immediately after submission',
        phase: 'phase5',
        priority: 'CRITICAL',
        isCompleted: false
      },

      // Phase 6: Post-Submission & Follow-up
      {
        taskId: 'task-19',
        title: 'Post-Submission Review Meeting organization',
        responsible: 'Mr. Alwand / Mr. Emir',
        deadline: '1-2 days after submission',
        phase: 'phase6',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-20',
        title: 'FCO (Full Corporate Offer) buyer-side feedback coordination',
        responsible: 'Mr. Alwand',
        deadline: 'Ongoing after submission',
        phase: 'phase6',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-21',
        title: 'Aramco response and compliance requests processing',
        responsible: 'Mr. Christian (Aramco Interface), Ms. Nourjaan (Documentation)',
        deadline: 'Upon Aramco response (ongoing)',
        phase: 'phase6',
        priority: 'HIGH',
        isCompleted: false
      },
      {
        taskId: 'task-22',
        title: 'Additional documentation or clarifications provision',
        responsible: 'Respective responsible parties as per request',
        deadline: 'As needed (open-ended)',
        phase: 'phase6',
        priority: 'MEDIUM',
        isCompleted: false
      },
      {
        taskId: 'task-23',
        title: 'Final approval and deal closure coordination',
        responsible: 'Mr. Alwand / Mr. Emir / All Parties',
        deadline: 'Upon Aramco approval (open-ended)',
        phase: 'phase6',
        priority: 'CRITICAL',
        isCompleted: false
      }
    ]
  })

  console.log('✅ Database seeded successfully with 23 Aramco Deal tasks!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
