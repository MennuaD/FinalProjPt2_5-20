<?php

    $name = "Davis, Mennua Netri Herta";
    $email = "mennuanetriherta.davis@mail.citytech.cuny.edu";
    $course = "CST-2409";

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Final Exam CSTX09</title>
    <link rel="stylesheet" href="format.css">
    <script src="task.js"></script>
    </head>
    <body>
    <div class="container">
            <h1>Semi-Conductor</h1>
            <div class="stock-table">
                    <div class="th">-1-</div>
                    <div class="th">-2-</div>
                    <div class="th">-3-</div>
                    <div class="th">-4-</div>
                    <div class="th">-5-</div>
                    <div class="th">-6-</div>
                    <section>

                    <?php
                    
                        $handle = fopen("semi-conductor.csv", "r");
                        $count = 0;
                        


                        while(($row = fgetcsv($handle)) !== FALSE){
                            if($count == 0){
                            $count ++;
                            continue;
                            }
                            //print_r($row[2]);
                            echo "<div class = 'stock' ><sup>$row[0]</sup><span class= 'text-content'>$row[1]</span><sub class = 'price'>$row[2]</sub></div>";
                        }
                        fclose($handle);

                    
                    ?>
                    

                    </section>
            </div>
            <div class="result"><label>Task 2:</label> <span
                            id="t2">1000</span></div>
            <div class="result"><label>Task 3:</label> <span
                            id="t3">1000</span></div>
            <div class="result"><label>Task 4:</label> <span
                            id="t4">1000</span></div>
            <div class="result"><label>Task 5:</label> <span
                            id="t5">1000</span></div>
            <div class="result"><label>Task 6:</label> <span
                            id="t6">1000</span></div>                        
    <div>

    </div>

    </div>

    </body>

</html>