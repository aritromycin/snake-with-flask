#!/bin/bash
#add analytics outside 1 also
[[ ! -f "./text_files/history.txt" ]] && echo "Time,SessionID,Username,Score,Cause,Duration,TimeImmune,speduptime" > ./text_files/history.txt
echo -e "Hello!"
n=-2
invop="\e[31mPlease enter a valid option.\e[0m"
selop="Please select an option: "
while [[ $n != "0" ]]
do
    echo "1. Look up user data"
    echo "2. Delete entries"
    echo "3. Perform log rotation"
    echo "4. Sort"
    echo -e "0. Exit"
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
                awk -F, -v user="$username" 'BEGIN{n=0} NR>=2 && $3==user {n=n+1; print $1 " SCORE: " $4 " Cause of death: " $5} END{if(n==0){print "This user does not exist!"}}' ./text_files/history.txt | less
            elif [[ $n1 == "2" ]]; then
                echo -n "Please enter username: "
                read username
                awk -F, -v user="$username" -f analytics.awk ./text_files/history.txt
            elif [[ $n1 == "0" ]]; then
                break
            else
                echo -e $invop
            fi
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
                    read confirm
                    echo -e $invop
                done
                if [[ $confirm == "Y" ]]; then
                    sed -i "/^$timestamp,/d" ./text_files/history.txt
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
                echo -e $invop
            done
            if [[ $confirm == "Y" ]]; then
                awk -F, -v user="$username" '$3==user {next} {print}' ./text_files/history.txt > t1.txt && mv t1.txt ./text_files/history.txt
                break
            elif [[ $confirm == "n" ]]; then
                continue
            fi
            elif (($n2==3)); then
                echo -n "Are you sure you want to delete all entries that don't match the format? [Y/n]"
                read confirm
                while [[ $confirm != "Y" && $confirm != "n" ]]; do
                    echo -e $invop
                done
                if [[ $confirm == "Y" ]]; then
                    echo "Time,SessionID,Username,Score,Cause,Duration,Time Immune,speduptime" > t2.txt
                    sed -nE '/^([0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])_(0[0-9]|1[0-9]|2[0-3]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9])),(S[0-9]+),([^,]+),([0-9]+),([^,]+),([0-9]+),([0-9]+),([0-9]+)$/p' ./text_files/history.txt >>t2.txt && mv t2.txt ./text_files/history.txt
                    break
                elif [[ $confirm == "n" ]]; then
                    continue
                fi
            elif (($n2==0)); then
                break
            else
                echo -e $invop
            fi
        done
    elif [[ $n == "3" ]]; then
            let lc=$(awk 'END {print NR}' ./text_files/history.txt)
            if (($lc<12)); then
                echo "There aren't enough entries to backup(<10)"
            else
                ts=$(date +"%Y-%m-%d_%H-%M-%S")
                name=(./text_files/history_${ts}.txt)
                head -n -10 ./text_files/history.txt |tail -n +2 >> $name 
                gzip $name
                head -n 1 ./text_files/history.txt > ./text_files/t3.txt
                tail -n 10 ./text_files/history.txt >> ./text_files/t3.txt 
                mv ./text_files/t3.txt ./text_files/history.txt
            fi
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
                head -1 ./text_files/history.txt > ./text_files/t4.txt
                tail -n +2 ./text_files/history.txt | sort -n -t ',' -k1,1 >> ./text_files/t4.txt && mv ./text_files/t4.txt ./text_files/history.txt
                break
            elif [[ $n4 == "2" ]]; then
                head -1 ./text_files/history.txt > ./text_files/t4.txt
                tail -n +2 ./text_files/history.txt | sort -n -t ',' -k3,3 >> ./text_files/t4.txt && mv ./text_files/t4.txt ./text_files/history.txt
                break
            elif [[ $n4 == "3" ]]; then
                head -1 ./text_files/history.txt > ./text_files/t4.txt
                tail -n +2 ./text_files/history.txt | sort -n -t ',' -k4,4 >> ./text_files/t4.txt && mv ./text_files/t4.txt ./text_files/history.txt
                break
            elif [[ $n4 == "4" ]]; then
                head -1 ./text_files/history.txt > ./text_files/t4.txt
                tail -n +2 ./text_files/history.txt | sort -n -t ',' -k6,6 >> ./text_files/t4.txt && mv ./text_files/t4.txt ./text_files/history.txt
                break
            elif [[ $n4 == "5" ]]; then
                head -1 ./text_files/history.txt > ./text_files/t4.txt
                tail -n +2 ./text_files/history.txt | sort -n -t ',' -k7,7 >> ./text_files/t4.txt && mv ./text_files/t4.txt ./text_files/history.txt
                break
            elif [[ $n4 == "6" ]]; then
                head -1 ./text_files/history.txt > ./text_files/t4.txt
                tail -n +2 ./text_files/history.txt | sort -n -t ',' -k8,8 >> ./text_files/t4.txt && mv ./text_files/t4.txt ./text_files/history.txt
                break
            elif [[ $n4 == "0" ]]; then
                break
            else
                echo -e $invop
            fi
        done
    elif [[ $n == "0" ]];  then
        break
    else
        echo -e $invop
    fi
done