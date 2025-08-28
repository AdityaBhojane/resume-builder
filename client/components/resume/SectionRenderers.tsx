import React from 'react';
import {
  PersonalInfo,
  ExperienceItem,
  SkillCategory,
  EducationItem,
  CertificationItem,
  ProjectItem,
  ResumeSection
} from '@shared/resume';
import { MapPin, Mail, Phone, Globe, Linkedin } from 'lucide-react';

interface SectionRendererProps {
  section: ResumeSection;
  isSelected?: boolean;
  onClick?: () => void;
  template?: string;
}

export function PersonalInfoRenderer({ section, isSelected, onClick, template = 'modern' }: SectionRendererProps) {
  const data = section.data as PersonalInfo;

  if (template === 'fang') {
    // FANG (Classic) template - left-aligned, no icons, ATS-friendly
    return (
      <div
        className={`mb-4 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
        onClick={onClick}
      >
        <div className="text-left">
          <h1 className="text-lg font-bold text-gray-900 mb-1">{data.fullName}</h1>
          <div className="space-y-0.5 text-xs text-gray-700">
            {data.email && <div>{data.email}</div>}
            {data.phone && <div>{data.phone}</div>}
            {data.location && <div>{data.location}</div>}
            {data.website && <div>{data.website}</div>}
            {data.linkedin && <div>{data.linkedin}</div>}
          </div>
        </div>
      </div>
    );
  }

  // Modern template - centered, with icons
  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <div className="text-center">
        <h1 className="text-xl font-bold text-gray-900 mb-1">{data.fullName}</h1>
        <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-600">
          {data.email && (
            <div className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              <span>{data.email}</span>
            </div>
          )}
          {data.phone && (
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>{data.phone}</span>
            </div>
          )}
          {data.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{data.location}</span>
            </div>
          )}
          {data.website && (
            <div className="flex items-center gap-1">
              <Globe className="h-3 w-3" />
              <span>{data.website}</span>
            </div>
          )}
          {data.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="h-3 w-3" />
              <span>{data.linkedin}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SummaryRenderer({ section, isSelected, onClick }: SectionRendererProps) {
  const data = section.data as string;

  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <h2 className="text-sm font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1">
        {section.title}
      </h2>
      <p className="text-gray-700 text-xs leading-tight">{data}</p>
    </div>
  );
}

export function ExperienceRenderer({ section, isSelected, onClick }: SectionRendererProps) {
  const data = section.data as ExperienceItem[];

  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <h2 className="text-sm font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1">
        {section.title}
      </h2>
      <div className="space-y-2">
        {data.map((experience) => (
          <div key={experience.id} className="space-y-1">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xs font-semibold text-gray-900">{experience.position}</h3>
                <p className="text-xs text-gray-700 font-medium">{experience.company}</p>
              </div>
              <div className="text-right text-xs text-gray-600">
                <p>
                  {experience.startDate} - {experience.current ? 'Present' : experience.endDate}
                </p>
              </div>
            </div>
            <div className="text-xs text-gray-700">
              {experience.description.split('\n').map((line, index) => (
                <p key={index} className="mb-0.5 leading-tight">{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsRenderer({ section, isSelected, onClick }: SectionRendererProps) {
  const data = section.data as SkillCategory[];

  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <h2 className="text-sm font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1">
        {section.title}
      </h2>
      <div className="space-y-2">
        {data.map((category) => (
          <div key={category.id}>
            <h3 className="text-xs font-semibold text-gray-900 mb-1">{category.category}</h3>
            <div className="flex flex-wrap gap-1">
              {category.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-0.5  text-gray-700 rounded-full text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EducationRenderer({ section, isSelected, onClick, template = 'modern' }: SectionRendererProps) {
  const data = section.data as EducationItem[];

  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <h2 className={`text-sm font-semibold text-gray-900 mb-2 pb-1 ${
        template === 'fang' ? 'border-b border-gray-900' : 'border-b border-gray-200'
      }`}>
        {section.title}
      </h2>
      <div className="space-y-2">
        {data.map((education) => (
          <div key={education.id} className="space-y-0.5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xs font-semibold text-gray-900">
                  {education.degree} in {education.field}
                </h3>
                <p className="text-xs text-gray-700 font-medium">{education.institution}</p>
                {education.gpa && (
                  <p className="text-xs text-gray-600">GPA: {education.gpa}</p>
                )}
              </div>
              <div className="text-right text-xs text-gray-600">
                <p>{education.startDate} - {education.endDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CertificationsRenderer({ section, isSelected, onClick, template = 'modern' }: SectionRendererProps) {
  const data = section.data as CertificationItem[];

  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <h2 className={`text-sm font-semibold text-gray-900 mb-2 pb-1 ${
        template === 'fang' ? 'border-b border-gray-900' : 'border-b border-gray-200'
      }`}>
        {section.title}
      </h2>
      <div className="space-y-2">
        {data.map((cert) => (
          <div key={cert.id} className="space-y-0.5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xs font-semibold text-gray-900">{cert.name}</h3>
                <p className="text-xs text-gray-700 font-medium">{cert.issuer}</p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-xs"
                  >
                    View Certificate
                  </a>
                )}
              </div>
              <div className="text-right text-xs text-gray-600">
                <p>Issued: {cert.date}</p>
                {cert.expiryDate && <p>Expires: {cert.expiryDate}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsRenderer({ section, isSelected, onClick, template = 'modern' }: SectionRendererProps) {
  const data = section.data as ProjectItem[];

  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <h2 className={`text-sm font-semibold text-gray-900 mb-2 pb-1 ${
        template === 'fang' ? 'border-b border-gray-900' : 'border-b border-gray-200'
      }`}>
        {section.title}
      </h2>
      <div className="space-y-2">
        {data.map((project) => (
          <div key={project.id} className="space-y-1">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xs font-semibold text-gray-900">{project.name}</h3>
                <div className="flex flex-wrap gap-0.5 mt-0.5">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-1.5 py-0.5  text-gray-700 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right text-xs text-gray-600 ml-2">
                <p>
                  {project.startDate} - {project.endDate || 'Present'}
                </p>
                <div className="flex gap-1 mt-0.5">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-xs"
                    >
                      Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-xs"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-700 leading-tight">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CustomSectionRenderer({ section, isSelected, onClick, template = 'modern' }: SectionRendererProps) {
  const data = section.data as { title: string; content: string };

  return (
    <div
      className={`mb-3 ${isSelected ? 'ring-2 ring-primary' : ''} cursor-pointer`}
      onClick={onClick}
    >
      <h2 className={`text-sm font-semibold text-gray-900 mb-2 pb-1 ${
        template === 'fang' ? 'border-b border-gray-900' : 'border-b border-gray-200'
      }`}>
        {section.title}
      </h2>
      <div className="text-xs text-gray-700 leading-tight whitespace-pre-wrap">
        {data.content}
      </div>
    </div>
  );
}
