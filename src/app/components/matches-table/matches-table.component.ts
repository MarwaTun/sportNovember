import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-matches-table',
  imports: [NgFor],
  templateUrl: './matches-table.component.html',
  styleUrl: './matches-table.component.css'
})
export class MatchesTableComponent {

  matchesTab: any = [

    { id: 1, scoreOne: 0, scoreTwo: 1, teamOne: "Team A", teamTwo: "Team B" },
    { id: 2, scoreOne: 4, scoreTwo: 3, teamOne: "Team C", teamTwo: "Team D" },
    { id: 3, scoreOne: 2, scoreTwo: 4, teamOne: "Team E", teamTwo: "Team F" },
    { id: 4, scoreOne: 2, scoreTwo: 4, teamOne: "Team E", teamTwo: "Team F" },
    { id: 5, scoreOne: 2, scoreTwo: 4, teamOne: "Team E", teamTwo: "Team F" }


  ];

}
