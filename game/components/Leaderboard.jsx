import { useState, useEffect } from 'react';
import { supabase, LeaderboardEntry } from '../lib/supabase';
import { Medal, Trophy, Award } from 'lucide-react';

export function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .order('moves', { ascending: true })
        .order('time_seconds', { ascending: true })
        .limit(10);

      if (error) throw error;
      setEntries(data || []);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getMedalIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 1:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 2:
        return <Award className="w-6 h-6 text-amber-700" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-gray-600 font-bold">{index + 1}</span>;
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Leaderboard</h2>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Leaderboard</h2>
      {entries.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No scores yet. Be the first to play!</p>
      ) : (
        <div className="space-y-3">
          {entries.map((entry, index) => (
            <div
              key={entry.id}
              className={`
                flex items-center justify-between p-4 rounded-lg transition-all
                ${index < 3 ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200' : 'bg-gray-50'}
              `}
            >
              <div className="flex items-center gap-4">
                {getMedalIcon(index)}
                <div>
                  <p className="font-semibold text-gray-900">{entry.player_name}</p>
                  <p className="text-sm text-gray-600">{formatTime(entry.time_seconds)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{entry.moves}</p>
                <p className="text-xs text-gray-600">moves</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
