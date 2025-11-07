/*
  # Create Admissions and Feedback Tables

  ## Overview
  This migration creates tables for managing student admissions and feedback for Madrasa Manahil-ul-Qur'an.

  ## New Tables
  
  ### admissions
  - `id` (uuid, primary key) - Unique identifier for each admission
  - `full_name` (text) - Full name of the applicant
  - `age` (integer) - Age of the applicant
  - `contact` (text) - Contact number
  - `email` (text, nullable) - Email address (optional)
  - `course` (text) - Selected course name
  - `created_at` (timestamptz) - Timestamp of submission

  ### feedback
  - `id` (uuid, primary key) - Unique identifier for each feedback
  - `name` (text) - Name of the person providing feedback
  - `rating` (integer) - Rating from 1-5 stars
  - `feedback` (text) - Feedback message
  - `created_at` (timestamptz) - Timestamp of submission

  ## Security
  - Enable RLS on both tables
  - Allow public insert access for admissions (anyone can apply)
  - Allow public insert and select access for feedback (anyone can submit and view)
  - No update or delete permissions to maintain data integrity

  ## Important Notes
  - All timestamps use automatic defaults for creation time
  - Both tables are designed for public access as this is an educational institution website
  - Data validation should also be handled on the client side
*/

CREATE TABLE IF NOT EXISTS admissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  age integer NOT NULL CHECK (age >= 5 AND age <= 100),
  contact text NOT NULL,
  email text,
  course text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit admission applications"
  ON admissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view admissions"
  ON admissions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  feedback text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit feedback"
  ON feedback
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view feedback"
  ON feedback
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_admissions_created_at ON admissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at DESC);
