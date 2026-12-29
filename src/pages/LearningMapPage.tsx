import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Map } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { LearningPathNode } from '../components/learning/LearningPathNode';
import { contentRepository } from '../services/contentRepository';
import type { Course, Unit, Lesson, LevelCode } from '../types/course';
import { useLearningStore } from '../stores/learningStore';

export const LearningMapPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId?: string }>();
  const { activeLevel, setActiveCourse, completedLessonIds, isLessonUnlocked } = useLearningStore();

  const [courses, setCourses] = useState<Course[]>([]);
  const [activeCourse, setActiveCourseState] = useState<Course | null>(null);
  const [units, setUnits] = useState<Unit[]>([]);
  const [unitLessonsMap, setUnitLessonsMap] = useState<Record<string, Lesson[]>>({});
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  useEffect(() => {
    async function loadMapData() {
      const allCourses = await contentRepository.getCourses();
      setCourses(allCourses);

      const target = courseId
        ? allCourses.find((c) => c.id === courseId) || allCourses[0]
        : allCourses.find((c) => c.level === activeLevel) || allCourses[0];

      setActiveCourseState(target);

      const courseUnits = await contentRepository.getUnitsByCourseId(target.id);
      setUnits(courseUnits);

      const map: Record<string, Lesson[]> = {};
      for (const unit of courseUnits) {
        const lessons = await contentRepository.getLessonsByUnitId(unit.id);
        map[unit.id] = lessons;
      }
      setUnitLessonsMap(map);
    }
    loadMapData();
  }, [courseId, activeLevel]);

  const handleSelectLevel = (levelCode: LevelCode) => {
    const matched = courses.find((c) => c.level === levelCode);
    if (matched) {
      setActiveCourseState(matched);
      setActiveCourse(matched.id, levelCode);
      navigate(`/learn/${matched.id}`);
    }
  };

  const handleSelectLesson = (lessonId: string) => {
    navigate(`/lesson/${lessonId}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-3xl mx-auto">
          {/* Header & Level Selector Tabs */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Map className="w-4 h-4" />
              Duolingo-Style Learning Path
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white">
              {activeCourse ? activeCourse.title : 'English Fluency Journey'}
            </h1>

            {/* Level Tabs */}
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as LevelCode[]).map((lvl) => {
                const isActive = activeCourse?.level === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => handleSelectLevel(lvl)}
                    className={`px-4 py-2 rounded-2xl font-black text-sm transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/30 scale-105'
                        : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Units Vertical Tree */}
          <div className="space-y-12 py-4">
            {units.map((unit) => {
              const lessons = unitLessonsMap[unit.id] || [];

              return (
                <div key={unit.id} className="space-y-6">
                  {/* Unit Banner */}
                  <div className="bg-gradient-to-r from-cyan-950/80 via-slate-900 to-blue-950/80 border border-cyan-500/30 rounded-3xl p-5 shadow-xl text-center space-y-1">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-cyan-400">
                      Unit {unit.order}
                    </span>
                    <h3 className="text-xl font-black text-white">{unit.title}</h3>
                    <p className="text-xs text-slate-300 max-w-md mx-auto">{unit.description}</p>
                  </div>

                  {/* S-Curve Path Nodes */}
                  <div className="flex flex-col items-center relative py-2">
                    {lessons.map((lesson, lessonIdx) => {
                      const isCompleted = completedLessonIds.includes(lesson.id);
                      const isUnlocked = isLessonUnlocked(lesson.id, lesson.prerequisiteLessonIds);
                      const status = isCompleted ? 'completed' : isUnlocked ? 'available' : 'locked';

                      return (
                        <LearningPathNode
                          key={lesson.id}
                          lesson={lesson}
                          status={status}
                          order={lessonIdx}
                          onSelectLesson={handleSelectLesson}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
