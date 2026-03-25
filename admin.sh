#!/bin/bash
[[ ! -f "history.txt" ]] && echo "Time,SessionID,Username,Score,Cause,Duration,Time Immune,speed time" > history.txt
echo "Hello!"
n=-2
while [[ $n -ne 0 ]]
do
    echo "1.Select Username to query about"
    echo "2.Delete Entries"
    echo "3.Perform log rotation"
    echo "4.Sort"
    echo "0.Exit"
    echo -n "Please select an option:"
    read n
    #need to fix when n is not integer
    if [[ $n -gt 0 || $n -lt 5 ]]; then
        if (($n==1)); then
            echo "1.View recent game scores"
            echo "2.View analytics"
            echo "0.Back"
            echo -n "Please select an option:"
            read n1
            echo -n "Please enter username:"
            read username
            if (($n1==1)); then
                awk -F, -v user="$username" 'NR>=2 && $3==user {print}' history.txt| tail -n 5
            elif (($n1==2)); then
                echo "do it"
            elif (($n1==0)); then
                continue
            else
                echo "Please enter a valid option"
            fi
            unset n1
            unset username
        elif (($n==2)); then
            while true; do
                echo "1.Delete entries based on timestamp"
                echo "2.Delete entries based on username"
                echo "3.Delete entries which don't match the format"
                echo "0.Back"
                echo -n "Please select an option:"
                read n2
                if (($n2==1)); then
                    echo -n "Please enter timestamp:"
                    read timestamp
                    echo "Are you sure you want to delete all entries of this timestamp '$timestamp'? [Y/n]"
                    read confirm
                    if [[ $confirm == "Y" ]]; then
                        sed -i "/^$timestamp,/d" history.txt
                        break
                    elif [[ $confirm == "n" ]]; then
                        continue
                    fi
                elif (($n2==2)); then
                echo -n "Please enter username:"
                read username
                echo "Are you sure you want to delete all entries of this username '$username'? [Y/n]"
                read confirm
                if [[ $confirm == "Y" ]]; then
                    awk -F, -v user="$username" '$3==user {next} {print}' history.txt > t1.txt && mv t1.txt history.txt
                    break
                elif [[ $confirm == "n" ]]; then
                    continue
                fi
                elif (($n2==3)); then
                    echo "2.3"
                elif (($n2==0)); then
                    break
                else
                    echo "Please enter a valid option"
                fi
            done
        elif (($n==0));  then
            break
        else
            echo "Please enter a valid option"
        fi
    else
        echo "Please enter a valid option"
    fi
done