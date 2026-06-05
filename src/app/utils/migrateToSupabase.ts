import { db } from './supabaseClient';

/**
 * Data Migration Script
 * Syncs existing localStorage data to Supabase
 */

export async function migrateToSupabase() {
  console.log('Starting data migration to Supabase...');

  try {
    // 1. Migrate companies
    await migrateCompanies();
    // 2. Migrate reviews
    await migrateReviews();
    // 3. Migrate interviews
    await migrateInterviews();
    // 4. Migrate categories
    await migrateCategories();
    // 5. Migrate replies from reviews and interviews
    await migrateReplies();

    console.log('Data migration completed successfully!');
    alert('数据迁移完成！现有数据已同步到 Supabase。');
  } catch (error) {
    console.error('Data migration failed:', error);
    alert('数据迁移失败，请检查控制台错误信息。');
  }
}

async function migrateCompanies() {
  console.log('Migrating companies...');
  const localCompanies = JSON.parse(localStorage.getItem('companies') || '[]');

  if (localCompanies.length === 0) {
    console.log('No local companies found.');
    return;
  }

  for (const company of localCompanies) {
    try {
      // Check if company already exists in Supabase
      const existing = await db.getCompanyById(company.id);
      if (existing) {
        console.log(`Company ${company.name} already exists, skipping.`);
        continue;
      }

      // Insert company to Supabase
      await db.addCompany({
        name: company.name,
        description: company.description,
        category: company.category,
      });
      console.log(`Migrated company: ${company.name}`);
    } catch (error) {
      console.error(`Failed to migrate company ${company.name}:`, error);
    }
  }
}

async function migrateReviews() {
  console.log('Migrating reviews...');
  const localReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');

  if (localReviews.length === 0) {
    console.log('No local reviews found.');
    return;
  }

  for (const review of localReviews) {
    try {
      // Insert review to Supabase
      await db.addReview({
        company_id: review.companyId,
        company_name: review.companyName,
        position: review.position,
        rating: review.rating,
        pros: review.pros,
        cons: review.cons,
        work_life_balance: review.workLifeBalance,
        salary: review.salary,
        culture: review.culture,
        user_id: review.userId || '00000000-0000-0000-0000-000000000000', // Default UUID for migrated data
      });
      console.log(`Migrated review for: ${review.companyName}`);
    } catch (error) {
      console.error(`Failed to migrate review for ${review.companyName}:`, error);
    }
  }
}

async function migrateInterviews() {
  console.log('Migrating interviews...');
  const localInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');

  if (localInterviews.length === 0) {
    console.log('No local interviews found.');
    return;
  }

  for (const interview of localInterviews) {
    try {
      // Insert interview to Supabase
      await db.addInterview({
        company_id: interview.companyId,
        company_name: interview.companyName,
        position: interview.position,
        difficulty: interview.difficulty,
        experience: interview.experience,
        process: interview.process,
        questions: interview.questions,
        result: interview.result,
        user_id: interview.userId || '00000000-0000-0000-0000-000000000000', // Default UUID for migrated data
      });
      console.log(`Migrated interview for: ${interview.companyName}`);
    } catch (error) {
      console.error(`Failed to migrate interview for ${interview.companyName}:`, error);
    }
  }
}

async function migrateCategories() {
  console.log('Migrating categories...');
  const localCategories = JSON.parse(localStorage.getItem('categories') || 'null');

  if (!localCategories) {
    console.log('No local categories found.');
    return;
  }

  // Categories are already inserted in the supabase_setup.sql script
  console.log('Categories should already be in Supabase from setup script.');
}

async function migrateReplies() {
  console.log('Migrating replies...');
  const localReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
  const localInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');

  let replyCount = 0;

  // Migrate replies from reviews
  for (const review of localReviews) {
    if (review.replies && review.replies.length > 0) {
      for (const reply of review.replies) {
        try {
          await db.addReply({
            content: reply.content,
            target_type: 'review',
            target_id: review.id,
            company_name: review.companyName,
            position: review.position,
            user_id: reply.userId || '00000000-0000-0000-0000-000000000000',
            user_name: reply.author || '匿名用户',
          });
          replyCount++;
          console.log(`Migrated reply for review: ${review.companyName}`);
        } catch (error) {
          console.error(`Failed to migrate reply:`, error);
        }
      }
    }
  }

  // Migrate replies from interviews
  for (const interview of localInterviews) {
    if (interview.replies && interview.replies.length > 0) {
      for (const reply of interview.replies) {
        try {
          await db.addReply({
            content: reply.content,
            target_type: 'interview',
            target_id: interview.id,
            company_name: interview.companyName,
            position: interview.position,
            user_id: reply.userId || '00000000-0000-0000-0000-000000000000',
            user_name: reply.author || '匿名用户',
          });
          replyCount++;
          console.log(`Migrated reply for interview: ${interview.companyName}`);
        } catch (error) {
          console.error(`Failed to migrate reply:`, error);
        }
      }
    }
  }

  console.log(`Migrated ${replyCount} replies total.`);
}

// Export a function to be called from the UI
export function triggerMigration() {
  if (confirm('确定要将本地数据迁移到 Supabase 吗？\n\n这将把 localStorage 中的所有公司、评价、面试经历和回复数据同步到 Supabase 数据库。')) {
    migrateToSupabase();
  }
}