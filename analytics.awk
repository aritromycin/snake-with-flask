BEGIN {
    sum = 0;
    sessions = 0;
    wall = 0;
    self = 0;
    dur = 0;
    timeimmune = 0;
    speedtime = 0;
}

{
    if ($3 == user) {
        sum = sum + $4;
        sessions = sessions + 1;
        dur = dur + $6;
        timeimmune = timeimmune + $7;
        speedtime = speedtime + $8;
        if ($5 == "wall") {
            wall = wall + 1;
        }
        else {
            self = self + 1;
        }
    }
    
}

END {
    if (sessions != 0) {
        avg = sum/sessions;
        avgdur = dur/sessions;
        avgimm = timeimmune/sessions;
        avgspeed = speedtime/sessions;
        if (wall > self) {
            more = "WALL";
        }
        else if (self > wall) {
            more = "SELF";
        }
        else {
            more = "EQUAL";
        }
        print "Games played: " sessions;
        print "Average score over all games played: " avg;
        print "Most frequent cause of death: " more;
        print "Average duration survived: " avgdur;
        print "Average time immune to walls: " avgimm;
        print "Average time sped up (after eating chocolate): " avgspeed;
    }
    else {
        print "This user does not exist!"
    }
    
}
