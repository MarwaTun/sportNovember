import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-teams-table',
  imports: [NgFor],
  templateUrl: './teams-table.component.html',
  styleUrl: './teams-table.component.css'
})
export class TeamsTableComponent {

  teamsTable: any = [
    { id: 1, name: "Team A", owner: "Owner", foundation: "1899" },
    { id: 2, name: "Team B", owner: "Owner", foundation: "1899" },
    { id: 3, name: "Team C", owner: "Owner", foundation: "1899" }
  ]

}
