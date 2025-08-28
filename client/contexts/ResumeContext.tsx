import React, { createContext, useContext, useReducer, ReactNode, useMemo } from 'react';
import { Resume, ResumeSection, createDefaultResume } from '@shared/resume';

interface ResumeState {
  resume: Resume;
  selectedSection: string | null;
  sidebarSections: ResumeSection[];
}

type ResumeAction =
  | { type: 'UPDATE_SECTION'; payload: { sectionId: string; data: any } }
  | { type: 'REORDER_SECTIONS'; payload: { sectionIds: string[] } }
  | { type: 'ADD_SECTION'; payload: ResumeSection }
  | { type: 'REMOVE_SECTION'; payload: { sectionId: string } }
  | { type: 'TOGGLE_SECTION_VISIBILITY'; payload: { sectionId: string } }
  | { type: 'SELECT_SECTION'; payload: { sectionId: string | null } }
  | { type: 'ADD_TO_SIDEBAR'; payload: { section: ResumeSection } }
  | { type: 'REMOVE_FROM_SIDEBAR'; payload: { sectionId: string } }
  | { type: 'MOVE_TO_RESUME'; payload: { sectionId: string; targetIndex: number } }
  | { type: 'MOVE_TO_SIDEBAR'; payload: { sectionId: string } }
  | { type: 'CHANGE_TEMPLATE'; payload: { template: string } };

const initialState: ResumeState = {
  resume: createDefaultResume(),
  selectedSection: null,
  sidebarSections: []
};

function resumeReducer(state: ResumeState, action: ResumeAction): ResumeState {
  switch (action.type) {
    case 'UPDATE_SECTION':
      return {
        ...state,
        resume: {
          ...state.resume,
          sections: state.resume.sections.map(section =>
            section.id === action.payload.sectionId
              ? { ...section, data: action.payload.data }
              : section
          ),
          updatedAt: new Date().toISOString()
        }
      };

    case 'REORDER_SECTIONS':
      const reorderedSections = action.payload.sectionIds.map((id, index) => {
        const section = state.resume.sections.find(s => s.id === id);
        return section ? { ...section, order: index } : null;
      }).filter(Boolean) as ResumeSection[];

      return {
        ...state,
        resume: {
          ...state.resume,
          sections: reorderedSections,
          updatedAt: new Date().toISOString()
        }
      };

    case 'ADD_SECTION':
      const newSection = {
        ...action.payload,
        order: state.resume.sections.length
      };
      return {
        ...state,
        resume: {
          ...state.resume,
          sections: [...state.resume.sections, newSection],
          updatedAt: new Date().toISOString()
        }
      };

    case 'REMOVE_SECTION':
      return {
        ...state,
        resume: {
          ...state.resume,
          sections: state.resume.sections.filter(s => s.id !== action.payload.sectionId),
          updatedAt: new Date().toISOString()
        },
        sidebarSections: state.sidebarSections.filter(s => s.id !== action.payload.sectionId)
      };

    case 'TOGGLE_SECTION_VISIBILITY':
      return {
        ...state,
        resume: {
          ...state.resume,
          sections: state.resume.sections.map(section =>
            section.id === action.payload.sectionId
              ? { ...section, isVisible: !section.isVisible }
              : section
          ),
          updatedAt: new Date().toISOString()
        }
      };

    case 'SELECT_SECTION':
      return {
        ...state,
        selectedSection: action.payload.sectionId
      };

    case 'ADD_TO_SIDEBAR':
      return {
        ...state,
        sidebarSections: [...state.sidebarSections, action.payload.section]
      };

    case 'REMOVE_FROM_SIDEBAR':
      return {
        ...state,
        sidebarSections: state.sidebarSections.filter(s => s.id !== action.payload.sectionId)
      };

    case 'MOVE_TO_RESUME':
      const sectionToMove = state.sidebarSections.find(s => s.id === action.payload.sectionId);
      if (!sectionToMove) return state;

      const updatedSections = [...state.resume.sections];
      updatedSections.splice(action.payload.targetIndex, 0, {
        ...sectionToMove,
        order: action.payload.targetIndex,
        isVisible: true
      });

      // Update order for all sections
      updatedSections.forEach((section, index) => {
        section.order = index;
      });

      return {
        ...state,
        resume: {
          ...state.resume,
          sections: updatedSections,
          updatedAt: new Date().toISOString()
        },
        sidebarSections: state.sidebarSections.filter(s => s.id !== action.payload.sectionId)
      };

    case 'MOVE_TO_SIDEBAR':
      const sectionToRemove = state.resume.sections.find(s => s.id === action.payload.sectionId);
      if (!sectionToRemove) return state;

      return {
        ...state,
        resume: {
          ...state.resume,
          sections: state.resume.sections.filter(s => s.id !== action.payload.sectionId),
          updatedAt: new Date().toISOString()
        },
        sidebarSections: [...state.sidebarSections, sectionToRemove]
      };

    case 'CHANGE_TEMPLATE':
      return {
        ...state,
        resume: {
          ...state.resume,
          template: action.payload.template,
          updatedAt: new Date().toISOString()
        }
      };

    default:
      return state;
  }
}

interface ResumeContextType {
  state: ResumeState;
  dispatch: React.Dispatch<ResumeAction>;
  updateSection: (sectionId: string, data: any) => void;
  reorderSections: (sectionIds: string[]) => void;
  addSection: (section: ResumeSection) => void;
  removeSection: (sectionId: string) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  selectSection: (sectionId: string | null) => void;
  moveToResume: (sectionId: string, targetIndex: number) => void;
  moveToSidebar: (sectionId: string) => void;
  changeTemplate: (template: string) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  const contextValue: ResumeContextType = useMemo(() => ({
    state,
    dispatch,
    updateSection: (sectionId: string, data: any) => {
      dispatch({ type: 'UPDATE_SECTION', payload: { sectionId, data } });
    },
    reorderSections: (sectionIds: string[]) => {
      dispatch({ type: 'REORDER_SECTIONS', payload: { sectionIds } });
    },
    addSection: (section: ResumeSection) => {
      dispatch({ type: 'ADD_SECTION', payload: section });
    },
    removeSection: (sectionId: string) => {
      dispatch({ type: 'REMOVE_SECTION', payload: { sectionId } });
    },
    toggleSectionVisibility: (sectionId: string) => {
      dispatch({ type: 'TOGGLE_SECTION_VISIBILITY', payload: { sectionId } });
    },
    selectSection: (sectionId: string | null) => {
      dispatch({ type: 'SELECT_SECTION', payload: { sectionId } });
    },
    moveToResume: (sectionId: string, targetIndex: number) => {
      dispatch({ type: 'MOVE_TO_RESUME', payload: { sectionId, targetIndex } });
    },
    moveToSidebar: (sectionId: string) => {
      dispatch({ type: 'MOVE_TO_SIDEBAR', payload: { sectionId } });
    },
    changeTemplate: (template: string) => {
      dispatch({ type: 'CHANGE_TEMPLATE', payload: { template } });
    }
  }), [state]);

  return (
    <ResumeContext.Provider value={contextValue}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
