document.getElementById('capture-btn').addEventListener('click',() => {
        const captureSection = document.getElementById('capture-section')

        html2canvas(captureSection).then((canvas) => {
            console.log(canvas)

            const previewContainer = document.getElementById('preview-container')

            const previewImage = document.getElementById('screenshot-preview')

            const imageData = canvas.toDataURL('image/png')

            previewImage.src = imageData

            document.getElementById('download-btn').addEventListener('click',() => {
                const link = document.createElement('a')
                link.href = imageData

                link.download = "artwork.png"
                link.click()
            })
        })
}) 