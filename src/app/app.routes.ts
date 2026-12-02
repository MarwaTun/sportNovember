import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { AdminComponent } from './components/admin/admin.component';
import { AddMatchComponent } from './components/add-match/add-match.component';
import { AddPlayerComponent } from './components/add-player/add-player.component';
import { AddTeamComponent } from './components/add-team/add-team.component';
import { MatchesComponent } from './components/matches/matches.component';
import { TeamsComponent } from './components/teams/teams.component';

export const routes: Routes = [

    { path: "", component: HomeComponent },
    { path: "signin", component: LoginComponent },
    { path: "inscription", component: SignupComponent },
    { path: "admin", component: AdminComponent },
    { path: "addMatch", component: AddMatchComponent },
    { path: "addPlayer", component: AddPlayerComponent },
    { path: "addTeam", component: AddTeamComponent },
    { path: "matches", component: MatchesComponent },
    { path: "teams", component: TeamsComponent }





];
