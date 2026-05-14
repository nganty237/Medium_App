import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface StaffPick {
  title: string;
  author: string;
  authorInitial: string;
  readTime: string;
  avatarColor: string;
}

@Component({
  selector: 'app-right-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './right-sidebar.html',
})
export class RightSidebarComponent {
  staffPicks: StaffPick[] = [
    {
      title: 'How I Built a SaaS in 30 Days',
      author: 'Alex Morgan',
      authorInitial: 'A',
      readTime: '5 min read',
      avatarColor: 'from-indigo-400 to-purple-500',
    },
    {
      title: 'The Art of Clean Code',
      author: 'Sarah Chen',
      authorInitial: 'S',
      readTime: '8 min read',
      avatarColor: 'from-pink-400 to-rose-500',
    },
    {
      title: 'Why AI Will Change Everything',
      author: 'James Patel',
      authorInitial: 'J',
      readTime: '6 min read',
      avatarColor: 'from-emerald-400 to-teal-500',
    },
  ];

  recommendedTopics: string[] = [
    'Technology', 'Programming', 'Design', 'Science',
    'Health', 'Business', 'Culture', 'AI',
  ];
}
