import { pgTable, serial, text, varchar, timestamp, integer } from 'drizzle-orm/pg-core';

export const bookings = pgTable('bookings', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  company: varchar('company', { length: 255 }),
  phone: varchar('phone', { length: 100 }),
  notes: text('notes'),
  bookingDate: varchar('booking_date', { length: 100 }).notNull(),
  bookingTime: varchar('booking_time', { length: 100 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const funnelSubmissions = pgTable('funnel_submissions', {
  id: serial('id').primaryKey(),
  businessType: varchar('business_type', { length: 100 }).notNull(),
  leadVolume: varchar('lead_volume', { length: 100 }).notNull(),
  biggestProblem: varchar('biggest_problem', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }),
  calculatedValue: integer('calculated_value').default(0).notNull(), // estimated revenue increase
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
