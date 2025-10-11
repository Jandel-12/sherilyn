 const biodataList = [
            {
                name: "Mark Jandel Inson",
                telephone: "09108082723",
                address: "Lucban, Quezon",
                email: "",
            },
            {
                name: "Christine B. Gulfo",
                telephone: "09512171583",
                address: "Lucena City",
                email: "christinegulo79@gmail.com",
            },
            {
                name: "Princess Mariz N. Clet",
                telephone: "09936453217",
                address: "Tayabas City",
                email: "princessmarizclet19@gmail,com",
            },
            {
                name: "Carl Joshua O. Jalbuena",
                telephone: "09498361771",
                address: "Tayabas City",
                email: "oggghhh@gmail.com",
            },
            {
                name: "Jaimenel Garcia",
                telephone: "09498361771",
                address: "Tayabas City",
                email: "oggghhh@gmail.com",
            },
            
        ];

        let currentIndex = 0;

        function updateBiodata(index) {
            const data = biodataList[index];
            document.getElementById('name').textContent = data.name;
            document.getElementById('telephone').textContent = data.telephone;
            document.getElementById('address').textContent = data.address;
            document.getElementById('email').textContent = data.email;
        }

        document.getElementById('prevBtn').addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + biodataList.length) % biodataList.length;
            updateBiodata(currentIndex);
        });

        document.getElementById('nextBtn').addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % biodataList.length;
            updateBiodata(currentIndex);
        });

        updateBiodata(currentIndex);