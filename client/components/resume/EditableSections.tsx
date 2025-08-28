import React, { useState, useEffect } from 'react';
import ContentEditable from 'react-contenteditable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useResume } from '@/contexts/ResumeContext';
import {
  PersonalInfo,
  ExperienceItem,
  SkillCategory,
  EducationItem,
  CertificationItem,
  ResumeSection
} from '@shared/resume';
import { Edit2, Plus, X, Check, MapPin, Mail, Phone, Globe, Linkedin } from 'lucide-react';

interface EditableSectionProps {
  section: ResumeSection;
  isSelected?: boolean;
  onSelect?: () => void;
  template?: string;
}

export function EditablePersonalInfo({ section, isSelected, onSelect, template = 'modern' }: EditableSectionProps) {
  const { updateSection } = useResume();
  const [data, setData] = useState(section.data as PersonalInfo);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    updateSection(section.id, data);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setData(section.data as PersonalInfo);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="mb-6 p-4 border-2 border-blue-300 rounded-lg">
        <div className="space-y-4">
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              value={data.fullName}
              onChange={(e) => setData({...data, fullName: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={data.email}
                onChange={(e) => setData({...data, email: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={data.phone}
                onChange={(e) => setData({...data, phone: e.target.value})}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={data.location}
                onChange={(e) => setData({...data, location: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={data.website || ''}
                onChange={(e) => setData({...data, website: e.target.value})}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input
              id="linkedin"
              value={data.linkedin || ''}
              onChange={(e) => setData({...data, linkedin: e.target.value})}
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSave} size="sm">
              <Check className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button onClick={handleCancel} variant="outline" size="sm">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`mb-6 cursor-pointer group relative ${isSelected ? 'ring-2 ring-primary' : ''}`}
      onClick={onSelect}
    >
      <Button
        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
        size="sm"
        variant="outline"
        onClick={(e) => {
          e.stopPropagation();
          setIsEditing(true);
        }}
      >
        <Edit2 className="h-3 w-3" />
      </Button>
      
      {template === 'fang' ? (
        // FANG (Classic) template - left-aligned, no icons, ATS-friendly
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
      ) : (
        // Modern template - centered, with icons
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-900 mb-1">{data.fullName}</h1>
          <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-600">
            {data.email && (
              <div className="flex items-center gap-1">
                {/* <Mail className="h-3 w-3" /> */}
                <span>{`${data.email} |`}</span>
              </div>
            )}
            {data.phone && (
              <div className="flex items-center gap-1">
                {/* <Phone className="h-3 w-3" /> */}
                <span>{`${data.phone} |`}</span>
              </div>
            )}
            {data.location && (
              <div className="flex items-center gap-1">
                {/* <MapPin className="h-3 w-3" /> */}
                <span>{`${data.location} |`}</span>
              </div>
            )}
            {data.website && (
              <div className="flex items-center gap-1">
                {/* <Globe className="h-3 w-3" /> */}
                <span>{`${data.website} |`}</span>
              </div>
            )}
            {data.linkedin && (
              <div className="flex items-center gap-1">
                {/* <Linkedin className="h-3 w-3" /> */}
                <span>{data.linkedin}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function EditableSummary({ section, isSelected, onSelect, template = 'modern' }: EditableSectionProps) {
  const { updateSection } = useResume();
  const [content, setContent] = useState(section.data as string);

  const handleChange = (evt: any) => {
    setContent(evt.target.value);
  };

  const handleBlur = () => {
    updateSection(section.id, content);
  };

  return (
    <div
      className={`mb-3 cursor-pointer group relative ${isSelected ? 'ring-2 ring-primary' : ''}`}
      onClick={onSelect}
    >
      <h2 className="text-sm font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1">
        {section.title}
      </h2>
      <ContentEditable
        html={content}
        disabled={false}
        onChange={handleChange}
        onBlur={handleBlur}
        className="text-xs text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-300 rounded p-2"
        style={{ minHeight: '40px' }}
      />
    </div>
  );
}

export function EditableExperience({ section, isSelected, onSelect, template = 'modern' }: EditableSectionProps) {
  const { updateSection } = useResume();
  const [data, setData] = useState(section.data as ExperienceItem[]);
  const [editingItem, setEditingItem] = useState<ExperienceItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddExperience = () => {
    const newExperience: ExperienceItem = {
      id: `exp_${Date.now()}`,
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    setEditingItem(newExperience);
    setIsDialogOpen(true);
  };

  const handleEditExperience = (item: ExperienceItem) => {
    setEditingItem({...item});
    setIsDialogOpen(true);
  };

  const handleSaveExperience = () => {
    if (!editingItem) return;
    
    const isNew = !data.find(item => item.id === editingItem.id);
    let updatedData;
    
    if (isNew) {
      updatedData = [...data, editingItem];
    } else {
      updatedData = data.map(item => 
        item.id === editingItem.id ? editingItem : item
      );
    }
    
    setData(updatedData);
    updateSection(section.id, updatedData);
    setIsDialogOpen(false);
    setEditingItem(null);
  };

  const handleDeleteExperience = (id: string) => {
    const updatedData = data.filter(item => item.id !== id);
    setData(updatedData);
    updateSection(section.id, updatedData);
  };

  return (
    <div
      className={`mb-3 cursor-pointer group relative ${isSelected ? 'ring-2 ring-primary' : ''}`}
      onClick={onSelect}
    >
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-1">
          {section.title}
        </h2>
        <Button
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            handleAddExperience();
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add
        </Button>
      </div>
      
      <div className="space-y-2">
        {data.map((experience) => (
          <div key={experience.id} className="space-y-1 group/item">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xs font-semibold text-gray-900">{experience.position}</h3>
                <p className="text-xs text-gray-700 font-medium">{experience.company}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right text-xs text-gray-600">
                  <p>{experience.startDate} - {experience.current ? 'Present' : experience.endDate}</p>
                </div>
                <div className="opacity-0 group-hover/item:opacity-100 transition-opacity flex gap-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditExperience(experience);
                    }}
                  >
                    <Edit2 className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteExperience(experience.id);
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-700 whitespace-pre-line leading-tight">
              {experience.description}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full max-w-sm sm:max-w-md lg:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingItem && data.find(item => item.id === editingItem.id) ? 'Edit' : 'Add'} Experience
            </DialogTitle>
          </DialogHeader>
          {editingItem && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Position</Label>
                  <Input
                    value={editingItem.position}
                    onChange={(e) => setEditingItem({...editingItem, position: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Company</Label>
                  <Input
                    value={editingItem.company}
                    onChange={(e) => setEditingItem({...editingItem, company: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label>Start Date</Label>
                  <Input
                    value={editingItem.startDate}
                    onChange={(e) => setEditingItem({...editingItem, startDate: e.target.value})}
                    placeholder="MM/YYYY"
                  />
                </div>
                <div>
                  <Label>End Date</Label>
                  <Input
                    value={editingItem.endDate}
                    onChange={(e) => setEditingItem({...editingItem, endDate: e.target.value})}
                    placeholder="MM/YYYY"
                    disabled={editingItem.current}
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingItem.current}
                      onChange={(e) => setEditingItem({...editingItem, current: e.target.checked})}
                    />
                    Current Position
                  </label>
                </div>
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                  rows={6}
                  placeholder="• Bullet point 1&#10;• Bullet point 2&#10;• Bullet point 3"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveExperience}>
                  Save
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Similar patterns would be implemented for EditableSkills, EditableEducation, EditableCertifications, etc.
// For brevity, I'll implement a simplified version of one more section

export function EditableCustomSection({ section, isSelected, onSelect, template = 'modern' }: EditableSectionProps) {
  const { updateSection } = useResume();
  const [data, setData] = useState(section.data as { title: string; content: string });

  const handleContentChange = (evt: any) => {
    const newData = { ...data, content: evt.target.value };
    setData(newData);
  };

  const handleContentBlur = () => {
    updateSection(section.id, data);
  };

  return (
    <div
      className={`mb-3 cursor-pointer group relative ${isSelected ? 'ring-2 ring-primary' : ''}`}
      onClick={onSelect}
    >
      <h2 className="text-sm font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1">
        {section.title}
      </h2>
      <ContentEditable
        html={data.content}
        disabled={false}
        onChange={handleContentChange}
        onBlur={handleContentBlur}
        className="text-xs text-gray-700 leading-tight whitespace-pre-wrap focus:outline-none focus:ring-2 focus:ring-blue-300 rounded p-2"
        style={{ minHeight: '40px' }}
      />
    </div>
  );
}
