import { Component } from '@angular/core';
import { TeamComponent } from '../team/team.component';
import { NgForOf } from '../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-teams',
  imports: [TeamComponent, NgFor],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css'
})
export class TeamsComponent {

  teamsData: any = [
    { id: 1, name: "Team A", owner: "Owner 1", foundation: "1899" },
    { id: 2, name: "Team B", owner: "Owner 2", foundation: "1899" },
    { id: 3, name: "Team C", owner: "Owner 3", foundation: "1899" },
  ]

}
