pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        APP_NAME      = '3dportofolio'
        IMAGE_NAME    = '3dportofolio'
        IMAGE_TAG     = "${env.BUILD_NUMBER}"
        APP_PORT      = '3000'
        // Optional: buat Secret Text di Jenkins dengan ID 'RESEND_API_KEY' jika form email diaktifkan
        // RESEND_API_KEY = credentials('RESEND_API_KEY')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh """
                    docker build \
                      -t ${IMAGE_NAME}:${IMAGE_TAG} \
                      -t ${IMAGE_NAME}:latest \
                      .
                """
            }
        }

        stage('Deploy Container') {
            steps {
                sh """
                    docker stop ${APP_NAME} || true
                    docker rm ${APP_NAME} || true
                    docker run -d \
                      --name ${APP_NAME} \
                      --restart unless-stopped \
                      -p ${APP_PORT}:3000 \
                      -e NODE_ENV=production \
                      -e RESEND_API_KEY="\${RESEND_API_KEY:-}" \
                      -e UMAMI_DOMAIN="\${UMAMI_DOMAIN:-}" \
                      -e UMAMI_SITE_ID="\${UMAMI_SITE_ID:-}" \
                      ${IMAGE_NAME}:latest
                """
            }
        }

        stage('Health Check') {
            steps {
                sh """
                    echo "Waiting for ${APP_NAME} to respond on port ${APP_PORT}..."
                    for i in \$(seq 1 15); do
                        if curl -fsS http://127.0.0.1:${APP_PORT}/ > /dev/null; then
                            echo "Deployment healthy!"
                            exit 0
                        fi
                        sleep 2
                    done
                    echo "Health check failed. Showing container logs:"
                    docker logs --tail 50 ${APP_NAME}
                    exit 1
                """
            }
        }
    }

    post {
        always {
            // Hapus dangling images agar disk server tidak penuh
            sh 'docker image prune -f || true'
        }
        success {
            echo "Build #${env.BUILD_NUMBER} (${APP_NAME}) deployed successfully on port ${APP_PORT}."
        }
        failure {
            echo "Build #${env.BUILD_NUMBER} (${APP_NAME}) failed."
        }
    }
}
