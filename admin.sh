#!/bin/bash
#add analytics outside 1 also
[[ ! -f "history.txt" ]] && echo "Time,SessionID,Username,Score,Cause,Duration,Time Immune,speed time" > history.txt
echo "Hello!"
n=-2
invop="Please enter a valid option."
selop="Please select an option: "
#fix autoabort when n is string
while [[ $n != "0" ]]
do
    echo "1. Look up user data"
    echo "2. Delete entries"
    echo "3. Perform log rotation"
    echo "4. Sort"
    echo "0. Exit"
    echo -n $selop
    read n
    if [[ $n == "1" ]]; then
        while true; do
            echo "1. View recent game scores"
            echo "2. View analytics"
            echo "0. Back"
            echo -n $selop
            read n1
            if [[ $n1 == "1" ]]; then
                echo -n "Please enter username: "
                read username
                awk -F, -v user="$username" 'NR>=2 && $3==user {print $1 " SCORE: " $4}' history.txt | tail -n 5
            elif [[ $n1 == "2" ]]; then
                echo -n "Please enter username: "
                read username
                awk -F, -v user="$username" -f analytics.awk history.txt
            elif [[ $n1 == "0" ]]; then
                continue
            else
                echo $invop
            fi
            unset n1
            unset usernames
        done
    elif [[ $n == "2" ]]; then
        while true; do
            echo "1. Delete entries based on timestamp"
            echo "2. Delete entries based on username"
            echo "3. Delete entries which don't match the format"
            echo "0. Back"
            echo -n $selop
            read n2
            if [[ $n2 == "1" ]]; then
                echo -n "Please enter timestamp: "
                read timestamp
                echo -n "Are you sure you want to delete all entries of this timestamp '$timestamp'? [Y/n]"
                read confirm
                while [[ $confirm != "Y" && $confirm != "n" ]]; do
                    echo $invop
                done
                if [[ $confirm == "Y" ]]; then
                    sed -i "/^$timestamp,/d" history.txt
                    break
                elif [[ $confirm == "n" ]]; then
                    continue
                fi
            elif (($n2==2)); then
            echo -n "Please enter username:"
            read username
            echo -n "Are you sure you want to delete all entries of this username '$username'? [Y/n]"
            read confirm
            while [[ $confirm != "Y" && $confirm != "n" ]]; do
                echo $invop
            done
            if [[ $confirm == "Y" ]]; then
                awk -F, -v user="$username" '$3==user {next} {print}' history.txt > t1.txt && mv t1.txt history.txt
                break
            elif [[ $confirm == "n" ]]; then
                continue
            fi
            elif (($n2==3)); then
                echo -n "Are you sure you want to delete all entries that don't match the format? [Y/n]"
                read confirm
                while [[ $confirm != "Y" && $confirm != "n" ]]; do
                    echo $invop
                done
                if [[ $confirm == "Y" ]]; then
                    sed -nE '/^([0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])_(0[0-9]|1[0-9]|2[0-3]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9])),(S[0-9]+),([^,]+),([0-9]+),([^,]+),([0-9]+),([0-9]+),([0-9]+)$/p' history.txt >t2.txt && mv t2.txt history.txt
                    break
                elif [[ $confirm == "n" ]]; then
                    continue
                fi
            elif (($n2==0)); then
                break
            else
                echo $invop
            fi
            unset n2
        done
    elif [[ $n == "3" ]]; then
        while true; do
            let lc=$(awk 'END {print NR}' history.txt)
            if (($lc<10)); then
                echo "There aren't enough entries to backup(<10)"
            else
                echo "reached"
                head -n -10 history.txt >> backup.txt 
                tail -n 10 history.txt > t3.txt && mv t3.txt history.txt
            fi
            unset lc
        done
    elif [[ $n == "4" ]]; then
        while true; do
            echo "1.Sort by timestamp"
            echo "2.Sort by username"
            echo "3.Sort by score"
            echo "4.Sort by duration"
            echo "5.Sort by time immune"
            echo "6.Sort by time spent with speed multiplier"
            echo "0.Back"
            echo -n $selop
            read n4
            if [[ $n4 == "1" ]] ; then
                head -1 history.txt > t4.txt
                tail -n +2 history.txt | sort -n -t ',' -k1,1 >> t4.txt && mv t4.txt history.txt
            elif [[ $n4 == "2" ]]; then
                head -1 history.txt > t4.txt
                tail -n +2 history.txt | sort -n -t ',' -k3,3 >> t4.txt && mv t4.txt history.txt
            elif [[ $n4 == "3" ]]; then
                head -1 history.txt > t4.txt
                tail -n +2 history.txt | sort -n -t ',' -k4,4 >> t4.txt && mv t4.txt history.txt
            elif [[ $n4 == "4" ]]; then
                head -1 history.txt > t4.txt
                tail -n +2 history.txt | sort -n -t ',' -k6,6 >> t4.txt && mv t4.txt history.txt
            elif [[ $n4 == "5" ]]; then
                head -1 history.txt > t4.txt
                tail -n +2 history.txt | sort -n -t ',' -k7,7 >> t4.txt && mv t4.txt history.txt
            elif [[ $n4 == "6" ]]; then
                head -1 history.txt > t4.txt
                tail -n +2 history.txt | sort -n -t ',' -k8,8 >> t4.txt && mv t4.txt history.txt
            elif [[ $n4 == "0" ]]; then
                break
            else
                echo $invop
            fi
            unset n4
        done
    elif [[ $n == "0" ]];  then
        break
    else
        echo $invop
    fi
done