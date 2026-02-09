
-- Allow public read access to sentences
CREATE POLICY "Allow public read access to sentences" ON sentences
FOR SELECT USING (true);

-- Allow users to read their own game sessions
CREATE POLICY "Users can read own game sessions" ON game_sessions
FOR SELECT USING (auth.uid() = user_id);

-- Allow users to insert their own game sessions
CREATE POLICY "Users can insert own game sessions" ON game_sessions
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own game sessions
CREATE POLICY "Users can update own game sessions" ON game_sessions
FOR UPDATE USING (auth.uid() = user_id);

-- Allow users to read their own progress
CREATE POLICY "Users can read own progress" ON progress_tracking
FOR SELECT USING (auth.uid() = user_id);

-- Allow users to insert/update their own progress
CREATE POLICY "Users can insert own progress" ON progress_tracking
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own progress
CREATE POLICY "Users can update own progress" ON progress_tracking
FOR UPDATE USING (auth.uid() = user_id);
